import { supabase } from './src/integrations/supabase/client';

// Polyfill localStorage for Node.js environment
// Polyfill localStorage for Node.js environment
class MemoryStorage {
    store: Record<string, string>;
    constructor() {
        this.store = {};
    }
    getItem(key: string) {
        return this.store[key] || null;
    }
    setItem(key: string, value: string) {
        this.store[key] = value;
    }
    removeItem(key: string) {
        delete this.store[key];
    }
    clear() {
        this.store = {};
    }
}

if (typeof localStorage === "undefined" || localStorage === null) {
    (global as any).localStorage = new MemoryStorage();
    (global as any).window = {
        dispatchEvent: () => { },
        addEventListener: () => { },
        removeEventListener: () => { }
    };
}

async function run() {
    console.log("--- Testing Select ---");
    const { data: products, error: err1 } = await supabase.from('products').select('*');
    if (err1) console.error("Select Error:", err1);
    else console.log("Products found:", products?.length);

    console.log("--- Testing Insert ---");
    const { data: newProd, error: err2 } = await supabase.from('products').insert({
        name: "Test Product",
        slug: "test-prod",
        price: "$100"
    });
    if (err2) console.error("Insert Error:", err2);
    else console.log("Inserted:", newProd);

    console.log("--- Testing Update ---");
    // Verify chaining works
    const { count, error: err3 } = await supabase.from('products').update({ price: "$200" }).eq('slug', 'test-prod');
    if (err3) console.error("Update Error:", err3);
    else console.log("Updated count:", count);

    console.log("--- Testing Auth ---");
    const { data: authData, error: errAuth } = await supabase.auth.signInWithPassword({
        email: 'admin@demo.com',
        password: 'admin123'
    });
    if (errAuth) console.error("Auth Error:", errAuth);
    else console.log("Logged in user:", authData.user?.email);
}

run();
