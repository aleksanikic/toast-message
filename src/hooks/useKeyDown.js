import React from 'react'

export function useKeyDown(key,callback){
    React.useEffect(() => {
        function escapeToast(event) {
            if (event.code === key) {
               callback(event);
            }
        }
        window.addEventListener("keydown", escapeToast);
        return () => window.removeEventListener("keydown", escapeToast);
    }, [callback, key]);

}