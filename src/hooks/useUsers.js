import { useState, useEffect, useCallback, useRef } from 'react';
import { fetchUsers } from '../utils/api';

const PAGE_SIZE = 10;

export function useUsers() {
  const [allUsers, setAllUsers] = useState([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('');
  const [genderFilter, setGenderFilter] = useState('');
  const [sortField, setSortField] = useState(''); // 'name' | 'age'
  const [sortDir, setSortDir] = useState('asc');
  const [page, setPage] = useState(1);

  const debounceRef = useRef(null);

  const load = useCallback(async (searchVal, pg) => {
    setLoading(true);
    setError(null);
    try {
      // DummyJSON search returns all matches; we handle client-side role/gender filter
      const skip = (pg - 1) * PAGE_SIZE;
      const data = await fetchUsers({ limit: 100, skip: 0, search: searchVal });
      setAllUsers(data.users);
      setTotal(data.total);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }, []);

  // Debounced search
  useEffect(() => {
    clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setPage(1);
      load(search, 1);
    }, 350);
    return () => clearTimeout(debounceRef.current);
  }, [search, load]);

  // When filters/sort change, reset page
  useEffect(() => { setPage(1); }, [roleFilter, genderFilter, sortField, sortDir]);

  // Derived: filter + sort + paginate client-side
  const filtered = allUsers
    .filter(u => roleFilter ? u.role === roleFilter : true)
    .filter(u => genderFilter ? u.gender === genderFilter : true);

  const sorted = [...filtered].sort((a, b) => {
    if (!sortField) return 0;
    if (sortField === 'name') {
      const na = `${a.firstName} ${a.lastName}`.toLowerCase();
      const nb = `${b.firstName} ${b.lastName}`.toLowerCase();
      return sortDir === 'asc' ? na.localeCompare(nb) : nb.localeCompare(na);
    }
    if (sortField === 'age') {
      return sortDir === 'asc' ? a.age - b.age : b.age - a.age;
    }
    return 0;
  });

  const totalPages = Math.ceil(sorted.length / PAGE_SIZE);
  const pageUsers = sorted.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  // Mutate helpers
  const addUserLocally = (user) => setAllUsers(prev => [user, ...prev]);
  const updateUserLocally = (updated) =>
    setAllUsers(prev => prev.map(u => u.id === updated.id ? { ...u, ...updated } : u));
  const deleteUserLocally = (id) =>
    setAllUsers(prev => prev.filter(u => u.id !== id));

  const toggleSort = (field) => {
    if (sortField === field) {
      setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    } else {
      setSortField(field);
      setSortDir('asc');
    }
  };

  return {
    users: pageUsers,
    allCount: sorted.length,
    totalCount: allUsers.length,
    loading,
    error,
    search, setSearch,
    roleFilter, setRoleFilter,
    genderFilter, setGenderFilter,
    sortField, sortDir, toggleSort,
    page, setPage,
    totalPages,
    addUserLocally,
    updateUserLocally,
    deleteUserLocally,
  };
}
