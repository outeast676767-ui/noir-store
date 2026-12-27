import { useEffect, useState} from 'react';
import {Navigate} from 'react-router-dom';
import {supabase} from '../lib/supabase.js';
function ProtectedRoute({children})
{
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        supabase.auth.getSession().then(({data}) => {
            setUser(data.session?.user ?? null);
            setLoading(false);
        });
    }, []);
    if (loading) {
        return <p>Загрузка...</p>;
    }
    return user ? children : <Navigate to="/login" replace />;
}
export default ProtectedRoute;