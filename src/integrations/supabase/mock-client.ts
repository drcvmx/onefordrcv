import { createClient } from "@supabase/supabase-js";
import { Database } from "./types";
import {
    fullProducts,
    fullCategories,
    fullCourses,
    fullTherapies,
    fullRetreats,
    fullCommunityVideos
} from "../../data/db_seed";

// --- Seed Data ---

// Use generated full data
const allProducts = fullProducts;
const allCategories = fullCategories;
const allCourses = fullCourses;
const allTherapies = fullTherapies;
const allRetreats = fullRetreats;
const allVideos = fullCommunityVideos;


const SEED_DATA = {
    products: allProducts,
    product_categories: allCategories,
    courses: allCourses,
    retreats: allRetreats,
    community_videos: allVideos,
    product_stone_variants: [],
    product_size_options: [],
    therapies: allTherapies,
    user_roles: [
        { id: "role-1", user_id: "admin-user", role: "admin" }
    ]
};

// --- Mock Engine ---

const DB_KEY = "mock_supabase_db";
const AUTH_KEY = "mock_supabase_auth";
const SEED_VERSION = "2026-02-18-v4"; // Increment this to force reset data

// Helper to get/set data
const getDb = () => {
    const stored = localStorage.getItem(DB_KEY);
    if (!stored) {
        localStorage.setItem(DB_KEY, JSON.stringify({ ...SEED_DATA, version: SEED_VERSION }));
        return SEED_DATA;
    }
    const parsed = JSON.parse(stored);

    // Check version
    if (parsed.version !== SEED_VERSION) {
        console.log("Mock DB Version mismatch. Resetting data...", parsed.version, "->", SEED_VERSION);
        const newData = { ...SEED_DATA, version: SEED_VERSION };
        localStorage.setItem(DB_KEY, JSON.stringify(newData));
        return newData;
    }

    return parsed;
};

const saveDb = (data: any) => {
    localStorage.setItem(DB_KEY, JSON.stringify({ ...data, version: SEED_VERSION }));
};

// Helper for Mock Auth
const getSession = () => {
    const stored = localStorage.getItem(AUTH_KEY);
    return stored ? JSON.parse(stored) : null;
};

const setSession = (session: any) => {
    if (session) {
        localStorage.setItem(AUTH_KEY, JSON.stringify(session));
    } else {
        localStorage.removeItem(AUTH_KEY);
    }
    // Notify listeners (simple implementation)
    window.dispatchEvent(new Event("supabase-auth-change"));
};

// --- Query Builder ---

class MockQueryBuilder {
    table: string;
    filters: any[];
    sorts: any[];
    _limit: number | null;
    _single: boolean;

    constructor(table: string) {
        this.table = table;
        this.filters = [];
        this.sorts = [];
        this._limit = null;
        this._single = false;
    }

    select(columns: string) {
        // We ignore columns for now and return *
        return this;
    }

    eq(column: string, value: any) {
        this.filters.push({ column, operator: 'eq', value });
        return this;
    }

    order(column: string, { ascending = true } = {}) {
        this.sorts.push({ column, ascending });
        return this;
    }

    limit(count: number) {
        this._limit = count;
        return this;
    }

    single() {
        this._single = true;
        return this;
    }

    async then(resolve: any, reject: any) {
        try {
            const db = getDb();
            let data = db[this.table] || [];

            // Apply Filters
            for (const filter of this.filters) {
                if (filter.operator === 'eq') {
                    data = data.filter((item: any) => item[filter.column] === filter.value);
                }
            }

            // Apply Sorts
            for (const sort of this.sorts) {
                data.sort((a: any, b: any) => {
                    const valA = a[sort.column];
                    const valB = b[sort.column];
                    if (valA < valB) return sort.ascending ? -1 : 1;
                    if (valA > valB) return sort.ascending ? 1 : -1;
                    return 0;
                });
            }

            // Apply Limit
            if (this._limit) {
                data = data.slice(0, this._limit);
            }

            // Apply Single
            if (this._single) {
                if (data.length === 0) return resolve({ data: null, error: { message: "No rows found" } });
                if (data.length > 1) return resolve({ data: null, error: { message: "Multiple rows found" } });
                data = data[0];
            }

            resolve({ data, error: null });
        } catch (err: any) {
            resolve({ data: null, error: err });
        }
    }

    // Write operations
    async insert(payload: any) {
        const db = getDb();
        const tableData = db[this.table] || [];

        // Handle array or single object
        const items = Array.isArray(payload) ? payload : [payload];

        const newItems = items.map((item: any) => ({
            ...item,
            id: item.id || Math.random().toString(36).substr(2, 9),
            created_at: new Date().toISOString()
        }));

        db[this.table] = [...tableData, ...newItems];
        saveDb(db);

        return { data: newItems, error: null };
    }

    update(payload: any) {
        // Return builder directly for chaining .eq()
        const builder = new MockFilterBuilder(this.table, 'update', payload);
        return builder;
    }

    delete() {
        const builder = new MockFilterBuilder(this.table, 'delete', null);
        return builder;
    }
}

class MockFilterBuilder {
    table: string;
    operation: 'update' | 'delete';
    payload: any;
    filters: any[];

    constructor(table: string, operation: 'update' | 'delete', payload: any) {
        this.table = table;
        this.operation = operation;
        this.payload = payload;
        this.filters = [];
    }

    eq(column: string, value: any) {
        this.filters.push({ column, operator: 'eq', value });
        return this;
    }

    async then(resolve: any, reject: any) {
        const db = getDb();
        let rows = db[this.table] || [];

        if (this.operation === 'delete') {
            const verify = (row: any) => {
                return this.filters.every(f => row[f.column] === f.value);
            }
            const initialLen = rows.length;
            rows = rows.filter((row: any) => !verify(row));
            db[this.table] = rows;
            saveDb(db);
            resolve({ data: null, error: null, count: initialLen - rows.length });
        }
        else if (this.operation === 'update') {
            let updatedCount = 0;
            rows = rows.map((row: any) => {
                const match = this.filters.every(f => row[f.column] === f.value);
                if (match) {
                    updatedCount++;
                    return { ...row, ...this.payload };
                }
                return row;
            });
            db[this.table] = rows;
            saveDb(db);
            resolve({ data: null, error: null, count: updatedCount });
        }
    }
}


// --- Main Mock Client ---

export const supabase = {
    from: (table: string) => new MockQueryBuilder(table),

    rpc: async (fn: string, args: any) => {
        if (fn === 'has_role') {
            // Check local storage for roles
            const session = getSession();
            if (!session || !session.user) return { data: false, error: null };

            const db = getDb();
            const role = db.user_roles.find((r: any) => r.user_id === args._user_id && r.role === args._role);
            return { data: !!role, error: null };
        }
        return { data: null, error: { message: "Function not mocked" } };
    },

    auth: {
        signInWithPassword: async ({ email, password }: any) => {
            if (email === 'admin@demo.com' && password === 'admin123') {
                const user = { id: 'admin-user', email, role: 'authenticated' };
                const session = { access_token: 'mock-token', user };
                setSession(session);
                return { data: { user, session }, error: null };
            }
            if (password === 'demo123') {
                const user = { id: 'user-' + Math.random(), email, role: 'authenticated' };
                const session = { access_token: 'mock-token', user };
                setSession(session);
                return { data: { user, session }, error: null };
            }
            return { data: { user: null, session: null }, error: { message: "Invalid credentials. Try admin@demo.com / admin123" } };
        },
        signUp: async ({ email, password }: any) => {
            // Auto login on signup for demo
            const user = { id: 'user-' + Math.random(), email, role: 'authenticated' };
            const session = { access_token: 'mock-token', user };
            setSession(session);
            return { data: { user, session }, error: null };
        },
        signOut: async () => {
            setSession(null);
            return { error: null };
        },
        getSession: async () => {
            return { data: { session: getSession() }, error: null };
        },
        onAuthStateChange: (callback: any) => {
            // A crude event listener
            const handler = () => {
                const s = getSession();
                callback('SIGNED_IN', s); // Event type doesn't matter much for our simple hooks
            };
            window.addEventListener('supabase-auth-change', handler);

            // Initial call
            const s = getSession();
            if (s) callback('SIGNED_IN', s);

            return { data: { subscription: { unsubscribe: () => window.removeEventListener('supabase-auth-change', handler) } } };
        }
    }
} as any;
