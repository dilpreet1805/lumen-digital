const DATOCMS_ENDPOINT = 'https://graphql.datocms.com/';
const isDev = process.env.NODE_ENV === 'development';

type RequestOptions = {
    variables?: Record<string,unknown>;
    includeDrafts?: boolean;
};

export async function performRequest<T>(
    query: string,
    { variables = {}, includeDrafts = false }: RequestOptions = {},
): Promise<T> {
    const response = await fetch(DATOCMS_ENDPOINT, {
        method: 'POST',
        headers: {
            Authorization: `Bearer ${process.env.DATOCMS_API_TOKEN}`,
            'Content-Type': 'application/json',
            ...(includeDrafts ? { 'X-Include-Drafts':'true' }: {}),
        },
        body: JSON.stringify({ query, variables }),
        ...(includeDrafts || isDev
            ? { cache: 'no-store' as const }
            :{ cache: 'force-cache' as const, next: {tags:['datocms']} }),
    });
    const json = await response.json();
     if (!response.ok || json.errors) {
        throw new Error(`DatoCMS error: ${JSON.stringify(json.errors ?? response.status)}`);
  }
  return json.data as T;
}