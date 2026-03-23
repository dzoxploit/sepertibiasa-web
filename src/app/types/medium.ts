export type Post = {
  guid: string;
  title: string;
  link: string;
  pubDate: string;
  content: string;
  thumbnail: string;
  description: string;
};

export type MediumResponse = {
  items: Post[];
};
