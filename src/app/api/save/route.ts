import { NextResponse } from 'next/server';
import prisma from '@/lib/db';
import { DiscordEmbedConfig } from '@/types/embed';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { key, config }: { key: string; config: DiscordEmbedConfig } = body;

    if (!key || !config) {
      return NextResponse.json({ error: 'Missing key or config' }, { status: 400 });
    }

    // Upsert: Update if key exists, Create if it doesn't
    const savedEmbed = await prisma.embed.upsert({
      where: { key },
      update: {
        config: JSON.stringify(config),
      },
      create: {
        key,
        config: JSON.stringify(config),
      },
    });

    return NextResponse.json({ success: true, key: savedEmbed.key });
  } catch (error) {
    console.error('Save error:', error);
    return NextResponse.json({ error: 'Failed to save embed' }, { status: 500 });
  }
}