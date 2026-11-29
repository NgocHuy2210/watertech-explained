#!/usr/bin/env python3
"""Read-Only Reddit Account Tracker & WaterTech Subreddit Question Radar (Stdlib-only).

Runs cleanly on GitHub Actions cron (avoids local ISP blocks, zero external deps):
- Uses official Reddit OAuth (`oauth.reddit.com`) when `REDDIT_CLIENT_ID` + `REDDIT_CLIENT_SECRET`
  are configured as Actions Secrets, with graceful fallback to public `.json` / Atom `.rss`.
- Tracks optional `REDDIT_USERNAME` Karma + recent post Upvotes / Upvote Ratio / Comments.
- Surfaces top practical engineering discussions from `r/Wastewater` and `r/environmental_engineering`
  for Stream B Shorts & Carousel topic ideas.
"""
import argparse
import base64
import datetime
import html
import json
import os
import re
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
import xml.etree.ElementTree as ET

USER_AGENT = "python:watertech-explained-radar:v1.0 (educational engineering digest)"
SUBREDDITS = ["Wastewater", "environmental_engineering"]


def _http_get(url: str, headers: dict = None, timeout: int = 15) -> tuple:
    hdrs = {"User-Agent": USER_AGENT, "Accept": "application/json, application/atom+xml, */*"}
    if headers:
        hdrs.update(headers)
    req = urllib.request.Request(url, headers=hdrs, method="GET")
    try:
        with urllib.request.urlopen(req, timeout=timeout) as resp:
            return resp.status, resp.read().decode("utf-8", errors="replace")
    except urllib.error.HTTPError as e:
        return e.code, e.read().decode("utf-8", errors="replace")
    except Exception as e:
        return 0, str(e)


def get_oauth_token(client_id: str, client_secret: str) -> str:
    if not client_id or not client_secret:
        return ""
    auth = base64.b64encode(f"{client_id}:{client_secret}".encode("utf-8")).decode("ascii")
    body = urllib.parse.urlencode({"grant_type": "client_credentials"}).encode("utf-8")
    req = urllib.request.Request(
        "https://www.reddit.com/api/v1/access_token",
        data=body,
        headers={
            "Authorization": f"Basic {auth}",
            "User-Agent": USER_AGENT,
            "Content-Type": "application/x-www-form-urlencoded",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=15) as resp:
            data = json.loads(resp.read().decode("utf-8", errors="replace"))
            return data.get("access_token") or ""
    except Exception as e:
        print(f"[REDDIT] OAuth token fetch failed: {e}", file=sys.stderr, flush=True)
        return ""


def _parse_atom_entries(xml_text: str, limit: int = 6) -> list:
    items = []
    try:
        root = ET.fromstring(xml_text)
    except Exception:
        return items
    ns = {"a": "http://www.w3.org/2005/Atom"}
    for entry in root.findall("a:entry", ns)[:limit]:
        title = (entry.findtext("a:title", default="", namespaces=ns) or "").strip()
        link_el = entry.find("a:link", ns)
        href = link_el.attrib.get("href", "") if link_el is not None else ""
        cat_el = entry.find("a:category", ns)
        sub = cat_el.attrib.get("term", "") if cat_el is not None else ""
        if title:
            items.append({"title": html.unescape(title), "url": href, "subreddit": sub, "score": None, "comments": None})
    return items


def fetch_user_stats(username: str, token: str = "") -> dict:
    uname = (username or "").strip().lstrip("u/")
    if not uname:
        return {"ok": False, "configured": False, "note": "REDDIT_USERNAME not set yet"}

    base = "https://oauth.reddit.com" if token else "https://www.reddit.com"
    hdrs = {"Authorization": f"Bearer {token}"} if token else {}

    st, raw = _http_get(f"{base}/user/{urllib.parse.quote(uname)}/about.json", hdrs)
    if st != 200:
        # Fallback to Atom RSS for recent submitted posts
        rst, rraw = _http_get(f"https://www.reddit.com/user/{urllib.parse.quote(uname)}/submitted/.rss?limit=5")
        if rst == 200:
            return {
                "ok": True,
                "configured": True,
                "mode": "rss_fallback",
                "username": uname,
                "post_karma": None,
                "comment_karma": None,
                "posts": _parse_atom_entries(rraw, limit=5),
            }
        return {"ok": False, "configured": True, "error": f"HTTP {st} (add REDDIT_CLIENT_ID/SECRET for OAuth)"}

    about = (json.loads(raw).get("data")) or {}
    pst, praw = _http_get(f"{base}/user/{urllib.parse.quote(uname)}/submitted.json?limit=6", hdrs)
    posts = []
    if pst == 200:
        for ch in ((json.loads(praw).get("data") or {}).get("children")) or []:
            d = ch.get("data") or {}
            posts.append(
                {
                    "title": d.get("title") or "",
                    "subreddit": d.get("subreddit") or "",
                    "score": int(d.get("score") or 0),
                    "upvote_ratio": round(float(d.get("upvote_ratio") or 0) * 100),
                    "comments": int(d.get("num_comments") or 0),
                    "url": "https://www.reddit.com" + (d.get("permalink") or ""),
                }
            )
    return {
        "ok": True,
        "configured": True,
        "mode": "oauth" if token else "public_json",
        "username": uname,
        "post_karma": int(about.get("link_karma") or 0),
        "comment_karma": int(about.get("comment_karma") or 0),
        "posts": posts,
    }


def fetch_subreddit_radar(subreddits: list, token: str = "", per_sub: int = 4) -> list:
    base = "https://oauth.reddit.com" if token else "https://www.reddit.com"
    hdrs = {"Authorization": f"Bearer {token}"} if token else {}
    found = []

    for sub in subreddits:
        st, raw = _http_get(f"{base}/r/{sub}/top.json?t=week&limit={per_sub + 2}", hdrs)
        if st == 200:
            try:
                children = ((json.loads(raw).get("data") or {}).get("children")) or []
                picked = 0
                for ch in children:
                    d = ch.get("data") or {}
                    if d.get("stickied"):
                        continue
                    found.append(
                        {
                            "subreddit": sub,
                            "title": d.get("title") or "",
                            "score": int(d.get("score") or 0),
                            "comments": int(d.get("num_comments") or 0),
                            "url": "https://www.reddit.com" + (d.get("permalink") or ""),
                        }
                    )
                    picked += 1
                    if picked >= per_sub:
                        break
                continue
            except Exception:
                pass

        # Fallback to public Atom RSS (often allowed even when .json is rate-limited)
        rst, rraw = _http_get(f"https://www.reddit.com/r/{sub}/top/.rss?t=week&limit={per_sub}")
        if rst == 200:
            for item in _parse_atom_entries(rraw, limit=per_sub):
                item["subreddit"] = sub
                found.append(item)
        else:
            print(f"[REDDIT] r/{sub} unavailable (json={st}, rss={rst})", file=sys.stderr, flush=True)

    return found


def format_telegram_digest(user_stats: dict, radar_posts: list) -> str:
    vn_tz = datetime.timezone(datetime.timedelta(hours=7))
    now_str = datetime.datetime.now(vn_tz).strftime("%d/%m %H:%M")
    lines = [f"👽 <b>REDDIT WATERTECH TRACKER &amp; TOPIC RADAR ({now_str} GMT+7)</b>", ""]

    if user_stats.get("configured"):
        if user_stats.get("ok"):
            uname = html.escape(user_stats["username"])
            if user_stats.get("post_karma") is not None:
                lines.append(
                    f"👤 <b>u/{uname}</b> · Post Karma: <b>{user_stats['post_karma']}</b> · "
                    f"Comment Karma: <b>{user_stats['comment_karma']}</b>"
                )
            else:
                lines.append(f"👤 <b>u/{uname}</b> (RSS mode)")
            for p in (user_stats.get("posts") or [])[:4]:
                t = html.escape(p["title"][:56])
                if p.get("score") is not None:
                    lines.append(
                        f"  └ <a href=\"{p['url']}\">{t}</a> (r/{p['subreddit']}) — "
                        f"⬆️ {p['score']} ({p['upvote_ratio']}%) · 💬 {p['comments']}"
                    )
                else:
                    lines.append(f"  └ <a href=\"{p['url']}\">{t}</a>")
        else:
            lines.append(f"👤 <b>Tài khoản Reddit:</b> ⚠️ {html.escape(str(user_stats.get('error')))}")
    else:
        lines.append("👤 <b>Tài khoản Reddit:</b> <i>Chưa đặt biến <code>REDDIT_USERNAME</code> trong GitHub Actions Variables/Secrets.</i>")

    lines.append("")
    if radar_posts:
        lines.append("🔥 <b>Chủ đề nóng tuần này trên r/Wastewater &amp; r/environmental_engineering:</b>")
        for p in radar_posts[:8]:
            t = html.escape(p["title"][:68])
            meta = f" — ⬆️ {p['score']} · 💬 {p['comments']}" if p.get("score") is not None else ""
            lines.append(f"• <b>r/{p['subreddit']}</b>: <a href=\"{p['url']}\">{t}</a>{meta}")
    else:
        lines.append(
            "⚠️ <i>GitHub Runner bị Reddit giới hạn truy cập ẩn danh — thêm <code>REDDIT_CLIENT_ID</code> &amp; "
            "<code>REDDIT_CLIENT_SECRET</code> (App Script miễn phí) vào GitHub Secrets để đọc 100% ổn định qua OAuth!</i>"
        )

    lines.append("\n<i>⚡ Chạy tự động qua GitHub Actions Cron (không phụ thuộc mạng nhà)</i>")
    return "\n".join(lines)


def send_telegram_html(msg: str) -> bool:
    tok = os.environ.get("TG_BOT_TOKEN", "").strip()
    chat = (os.environ.get("TG_CONTENT_CHAT_ID") or os.environ.get("TG_CHAT_ID") or "").strip()
    if not tok or not chat:
        print("[TELEGRAM] Skipped (missing TG_BOT_TOKEN / TG_CONTENT_CHAT_ID).", flush=True)
        return False
    res = subprocess.run(
        [
            "curl",
            "-sS",
            "--max-time",
            "30",
            "-d",
            f"chat_id={chat}",
            "-d",
            "parse_mode=HTML",
            "-d",
            "disable_web_page_preview=true",
            "--data-urlencode",
            f"text={msg}",
            f"https://api.telegram.org/bot{tok}/sendMessage",
        ],
        capture_output=True,
        text=True,
    )
    ok = res.returncode == 0 and '"ok":true' in res.stdout
    print(f"[TELEGRAM] sendMessage ok={ok}", flush=True)
    return ok


def main():
    parser = argparse.ArgumentParser(description="GitHub Actions Reddit Tracker & WaterTech Radar")
    parser.add_argument("--username", default=os.environ.get("REDDIT_USERNAME", ""))
    parser.add_argument("--send-telegram", action="store_true")
    parser.add_argument("--out-json", default="")
    args = parser.parse_args()

    cid = os.environ.get("REDDIT_CLIENT_ID", "").strip()
    csec = os.environ.get("REDDIT_CLIENT_SECRET", "").strip()
    token = get_oauth_token(cid, csec) if (cid and csec) else ""

    user_stats = fetch_user_stats(args.username, token)
    radar_posts = fetch_subreddit_radar(SUBREDDITS, token, per_sub=4)

    result = {
        "updated_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "auth_mode": "oauth" if token else "public_fallback",
        "user": user_stats,
        "radar_count": len(radar_posts),
        "radar": radar_posts,
    }
    print(json.dumps(result, ensure_ascii=False, indent=2))

    if args.out_json:
        with open(args.out_json, "w", encoding="utf-8") as f:
            json.dump(result, f, ensure_ascii=False, indent=2)

    if args.send_telegram:
        digest = format_telegram_digest(user_stats, radar_posts)
        send_telegram_html(digest)


if __name__ == "__main__":
    main()
