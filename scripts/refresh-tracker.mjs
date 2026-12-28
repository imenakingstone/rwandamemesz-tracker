const token = process.env.IG_ACCESS_TOKEN;
const userId = process.env.IG_USER_ID;
const version = process.env.META_GRAPH_VERSION || "v27.0";
const hashtag = "rwandamemesz";
if (!token || !userId) {
  console.log("Instagram API credentials are not configured; keeping the tracker in setup mode.");
  process.exit(0);
}
const api = async (path) => {
  const url = new URL(`https://graph.facebook.com/${version}/${path}`);
  url.searchParams.set("access_token", token);
  const response = await fetch(url);
  const body = await response.json();
  if (!response.ok || body.error) throw new Error(body.error?.message || `Instagram API returned ${response.status}`);
  return body;
};
const search = await api(`ig_hashtag_search?user_id=${encodeURIComponent(userId)}&q=${hashtag}`);
const hashtagId = search.data?.[0]?.id;
if (!hashtagId) throw new Error("Instagram API did not return a hashtag ID. Check account eligibility and permissions.");
const media = await api(`${hashtagId}/recent_media?user_id=${encodeURIComponent(userId)}&fields=id,caption,media_type,permalink,timestamp,like_count,comments_count&limit=25`);
const profile = await api(`${encodeURIComponent(userId)}?fields=id,username,followers_count,media_count`);
const posts = (media.data || []).map(p => ({
  id: p.id, caption: p.caption || "", media_type: p.media_type || null,
  permalink: p.permalink || null, timestamp: p.timestamp || null,
  like_count: Number.isFinite(p.like_count) ? p.like_count : null,
  comments_count: Number.isFinite(p.comments_count) ? p.comments_count : null
}));
const totalLikes = posts.reduce((n,p)=>n+(p.like_count||0),0);
const totalComments = posts.reduce((n,p)=>n+(p.comments_count||0),0);
const summary = posts.length
  ? `Found ${posts.length} recent public hashtag posts. Together they show ${totalLikes.toLocaleString()} likes and ${totalComments.toLocaleString()} comments where Instagram made those metrics available. This is a sample, not the full hashtag.`
  : "The official API returned no recent public hashtag posts for this check.";
const snapshot = {
  connected: true, updated_at: new Date().toISOString(), hashtag, creator: "callme_big_king",
  summary, posts, creator_profile: {
    username: profile.username || null,
    followers_count: profile.followers_count ?? null,
    media_count: profile.media_count ?? null
  },
  source: "Instagram Graph API", sample_size: posts.length
};
await import("node:fs/promises").then(fs => fs.writeFile("data/tracker.json", JSON.stringify(snapshot, null, 2) + "\n"));
console.log(`Updated tracker with ${posts.length} eligible public hashtag posts.`);
