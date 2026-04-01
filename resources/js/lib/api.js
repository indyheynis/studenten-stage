const API_BASE = '/api';

export async function fetchLeerbedrijven(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/leerbedrijven${query ? '?' + query : ''}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
}

export async function fetchLeerbedrijf(id) {
    const res = await fetch(`${API_BASE}/leerbedrijven/${id}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
}

export async function createLeerbedrijf(data) {
    const res = await fetch(`${API_BASE}/leerbedrijven`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
}

export async function updateLeerbedrijf(id, data) {
    const res = await fetch(`${API_BASE}/leerbedrijven/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
}

export async function deleteLeerbedrijf(id) {
    const res = await fetch(`${API_BASE}/leerbedrijven/${id}`, {
        method: 'DELETE',
        headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
    });
    if (!res.ok) throw new Error('Failed to delete');
}

export async function toggleGebeld(id, gebeldOp) {
    const res = await fetch(`${API_BASE}/leerbedrijven/${id}/toggle-gebeld`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify({ gebeld_op: gebeldOp }),
    });
    if (!res.ok) throw new Error('Failed to update');
    return res.json();
}

export async function toggleMotivatiegesprek(id, motivatiegesprek) {
    const res = await fetch(`${API_BASE}/leerbedrijven/${id}/toggle-motivatiegesprek`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify({ motivatiegesprek }),
    });
    if (!res.ok) throw new Error('Failed to update');
    return res.json();
}

export async function fetchStats() {
    const res = await fetch(`${API_BASE}/leerbedrijven/stats`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
}

export async function fetchStudenten(params = {}) {
    const query = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}/studenten${query ? '?' + query : ''}`);
    if (!res.ok) throw new Error('Failed to fetch');
    return res.json();
}

export async function createStudent(data) {
    const res = await fetch(`${API_BASE}/studenten`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
}

export async function updateStudent(id, data) {
    const res = await fetch(`${API_BASE}/studenten/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
        body: JSON.stringify(data),
    });
    const json = await res.json();
    if (!res.ok) throw json;
    return json;
}

export async function deleteStudent(id) {
    const res = await fetch(`${API_BASE}/studenten/${id}`, {
        method: 'DELETE',
        headers: { 'X-CSRF-TOKEN': document.querySelector('meta[name="csrf-token"]')?.content },
    });
    if (!res.ok) throw new Error('Failed to delete');
}
