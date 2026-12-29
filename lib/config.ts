//manages our app's configuration settings

export function getAppTimeZone(): string {
    const defaultTimeZone = "America/Toronto";
    return process.env.APP_TIMEZONE || defaultTimeZone;
}