const BASE = 'https://dummyjson.com';

export async function fetchUsers({ limit = 10, skip = 0, search = '' } = {}) {
  const url = search
    ? `${BASE}/users/search?q=${encodeURIComponent(search)}&limit=${limit}&skip=${skip}`
    : `${BASE}/users?limit=${limit}&skip=${skip}`;

  const res = await fetch(url);
  if (!res.ok) throw new Error('Failed to fetch users');
  return res.json(); // { users, total, skip, limit }
}

export async function fetchUser(id) {
  const res = await fetch(`${BASE}/users/${id}`);
  if (!res.ok) throw new Error('User not found');
  return res.json();
}

export async function createUser(data) {
  const res = await fetch(`${BASE}/users/add`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to create user');
  return res.json();
}

export async function updateUser(id, data) {
  const res = await fetch(`${BASE}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error('Failed to update user');
  return res.json();
}

export async function deleteUser(id) {
  const res = await fetch(`${BASE}/users/${id}`, { method: 'DELETE' });
  if (!res.ok) throw new Error('Failed to delete user');
  return res.json();
}
