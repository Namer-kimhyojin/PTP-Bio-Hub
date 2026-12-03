export function formspreeEndpoint(formId: string | undefined) {
  const id = formId?.trim() ?? "";
  return /^[a-z0-9]{6,32}$/i.test(id) ? `https://formspree.io/f/${id}` : null;
}

export async function submitForm(endpoint: string, data: FormData) {
  return fetch(endpoint, {
    method: "POST",
    body: data,
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(15000),
  });
}
