import Contentstack from "contentstack";

const apiKey = process.env.CONTENTSTACK_API_KEY;
const deliveryToken = process.env.CONTENTSTACK_DELIVERY_TOKEN;
const environment = process.env.CONTENTSTACK_ENVIRONMENT || "development";

const AUTHORS = [
  {
    uid: "author-1",
    name: "Rahul Sharma",
    bio: "Rahul is a full-stack developer with 8+ years of experience in building scalable web applications and working with modern JavaScript frameworks.",
    profile_image: { url: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80" }
  },
  {
    uid: "author-2",
    name: "Priya Verma",
    bio: "Priya is an AI researcher and tech writer who loves simplifying complex topics like machine learning and data science for developers.",
    profile_image: { url: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&q=80" }
  },
  {
    uid: "author-3",
    name: "Alex Johnson",
    bio: "Senior Software Engineer with a passion for cloud architecture, distributed systems, and open-source contribution.",
    profile_image: { url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80" }
  },
  {
    uid: "author-4",
    name: "Sarah Lee",
    bio: "Creative UI/UX Designer and Frontend Developer focusing on web accessibility and creating modern, responsive design systems.",
    profile_image: { url: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&q=80" }
  }
];

const BLOGS = [
  {
    uid: "blog-1",
    title: "Getting Started with Next.js",
    url: "/getting-started-nextjs",
    content: "<p>Next.js is a powerful React framework that enables developers to build fast and scalable web applications.</p><p>It provides features like server-side rendering, static site generation, and API routes.</p><p>In this blog, we will explore how to set up a Next.js project and understand its core concepts.</p>",
    author: [AUTHORS[0]],
    published_date: new Date("2023-10-15").toISOString(),
    featured_image: { url: "https://images.unsplash.com/photo-1618477388954-7852f32655ec?w=800&q=80" }
  },
  {
    uid: "blog-2",
    title: "Mastering Tailwind CSS in 10 Minutes",
    url: "/master-tailwind-css",
    content: "<p>Tailwind CSS is a utility-first CSS framework that has completely changed how we style websites.</p><p>Instead of writing custom CSS classes, you use predefined utilities to build your layout directly in your markup.</p><p>Let's dive into some advanced techniques and custom configurations to speed up your workflow.</p>",
    author: [AUTHORS[3]],
    published_date: new Date("2023-11-02").toISOString(),
    featured_image: { url: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&q=80" }
  },
  {
    uid: "blog-3",
    title: "Understanding Serverless Architecture",
    url: "/serverless-architecture",
    content: "<p>Serverless computing allows you to build and run applications and services without thinking about servers.</p><p>With serverless applications, the cloud provider automatically provisions, scales, and manages the infrastructure required to run the code.</p><p>In this article, we'll break down the pros and cons of moving to a serverless model.</p>",
    author: [AUTHORS[2]],
    published_date: new Date("2023-12-10").toISOString(),
    featured_image: { url: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&q=80" }
  },
  {
    uid: "blog-4",
    title: "The Future of AI in Web Development",
    url: "/future-of-ai",
    content: "<p>Artificial Intelligence is no longer just a buzzword; it's actively reshaping how we build the web.</p><p>From intelligent code completion to automated testing and even design generation, AI tools are becoming indispensable.</p><p>We will explore how AI integrations are making developers faster and creating more personalized user experiences.</p>",
    author: [AUTHORS[1]],
    published_date: new Date("2024-01-20").toISOString(),
    featured_image: { url: "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80" }
  }
];

class MockQuery {
  contentType: string;
  filters: Record<string, any> = {};

  constructor(contentType: string) {
    this.contentType = contentType;
  }

  includeReference() {
    return this;
  }

  where(key: string, value: any) {
    this.filters[key] = value;
    return this;
  }

  toJSON() {
    return this;
  }

  async find() {
    let data: any[] = this.contentType === "blog" ? BLOGS : AUTHORS;
    
    for (const [key, value] of Object.entries(this.filters)) {
      data = data.filter((item: any) => {
        if (key === 'url') {
           const itemUrl = item.url.replace(/^\//, '');
           const searchUrl = value.replace(/^\//, '');
           return itemUrl === searchUrl;
        }
        return item[key] === value;
      });
    }

    return [data, data.length];
  }
}

const Stack = apiKey && deliveryToken
  ? Contentstack.Stack({ api_key: apiKey, delivery_token: deliveryToken, environment })
  : {
      ContentType: (type: string) => ({ Query: () => new MockQuery(type) }),
    };

export { Stack };
