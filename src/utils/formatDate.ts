export function formatDate(input: string | number | Date): string {
  return new Date(input).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  })
}
