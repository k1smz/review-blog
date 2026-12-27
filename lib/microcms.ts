import { createClient } from "microcms-js-sdk";
import type { MicroCMSImage, MicroCMSListContent } from "microcms-js-sdk";

if (!process.env.MICROCMS_SERVICE_DOMAIN || !process.env.MICROCMS_API_KEY) {
  throw new Error("microCMSの環境変数が未設定です");
}

export const client = createClient({
  serviceDomain: process.env.MICROCMS_SERVICE_DOMAIN,
  apiKey: process.env.MICROCMS_API_KEY,
});

export type Genre = { name: string } & MicroCMSListContent;

export type Review = {
  title: string;
  body: string;
  thumbnail?: MicroCMSImage;
  workTitle?: string;
  creator?: string;
  genre: Genre;
  details?: string;
  icon?: string[];
  workUrl?: string;
} & MicroCMSListContent;