const BLOG_API_URL = "https://blog.robinski.ch/api/latest-posts.json";
const blogPostList = document.querySelector("#latest-blog-posts");
const blogFeedStatus = document.querySelector("#blog-feed-status");

async function loadLatestBlogPosts() {
    try {
        const response = await fetch(BLOG_API_URL);
        if (!response.ok) {
            throw new Error(`Blog feed request failed with status ${response.status}`);
        }

        const data = await response.json();
        if (!data || !Array.isArray(data.posts)) {
            throw new Error("Blog feed response has an invalid format.");
        }

        const listItems = data.posts.slice(0, 3).map((post) => {
            if (typeof post.title !== "string" || typeof post.url !== "string") {
                throw new Error("Blog feed contains an invalid post.");
            }

            const postUrl = new URL(post.url, BLOG_API_URL);
            if (postUrl.protocol !== "https:" || postUrl.hostname !== "blog.robinski.ch") {
                throw new Error("Blog feed contains an invalid post URL.");
            }

            const item = document.createElement("li");
            const link = document.createElement("a");
            link.href = postUrl.href;
            link.textContent = post.title;
            item.append(link);
            return item;
        });

        blogPostList.replaceChildren(...listItems);
        blogFeedStatus.textContent = listItems.length ? "" : "No blog posts yet.";
    } catch (error) {
        console.error("Could not load the latest blog posts.", error);
        blogFeedStatus.textContent = "Blog posts are temporarily unavailable.";
    }
}

loadLatestBlogPosts();
