import { Metadata } from 'next';
import prisma from '@/lib/db';
import { notFound, redirect } from 'next/navigation';
import { headers } from 'next/headers';
import { DiscordEmbedConfig } from '@/types/embed';

interface Props {
  params: Promise<{ key: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  const embed = await prisma.embed.findUnique({ where: { key } });
  if (!embed) return {};

  const config: DiscordEmbedConfig = JSON.parse(embed.config);

  return {
    title: config.title,
    description: config.description,
    openGraph: {
      title: config.title,
      description: config.description,
      url: config.url,
      siteName: config.site_name || 'e.potatogamer.uk',
      images: config.image ? [{ url: config.image }] : [],
    },
    twitter: {
      card: config.image ? 'summary_large_image' : 'summary',
      title: config.title,
      description: config.description,
      images: config.image ? [config.image] : [],
    },
    other: {
      'theme-color': config.color || '#7289da',
    },
  };
}

export default async function LanderPage({ params }: Props) {
  const { key } = await params;
  const headerList = await headers();
  const userAgent = headerList.get('user-agent') || '';

  // 1. Fetch data
  const embed = await prisma.embed.findUnique({ where: { key } });
  if (!embed) notFound();

  const config: DiscordEmbedConfig = JSON.parse(embed.config);

  // 2. Increment analytics (async, don't block the user)
  prisma.embed.update({
    where: { key },
    data: { request_count: { increment: 1 }, last_requested: new Date() }
  }).catch(() => {});

  // 3. Smart redirect — bots see the metadata, humans get sent on their way
  const isBot = /Discordbot|Twitterbot|Slackbot|facebookexternalhit|LinkedInBot|WhatsApp/i.test(userAgent);

  if (!isBot) {
    redirect(config.redirect_url || '/');
  }

  // Bots get a blank page with all metadata injected into <head>
  return null;
}