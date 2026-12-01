export const DISCORD_INVITE = 'https://discord.gg/akK6f3JKY'

/** Путь к картинке из public/art с учётом base (на GitHub Pages сайт лежит в подпапке). */
export const art = (file: string) => import.meta.env.BASE_URL + 'art/' + file
