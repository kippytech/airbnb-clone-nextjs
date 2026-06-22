'use server';

import { cookies } from 'next/headers';

export async function handleRefresh() {
    console.log('handleRefresh');

    const refreshToken = await getRefreshToken();

    //ADDED
    if (!refreshToken) {
        await resetAuthCookies();
        return null;
    }

    //BETTER TO WRAP IN A TRY CATCH BLOCK & RESET AUTHCOOKIES & RETURN NULL IN CATCH
    const token = await fetch('http://localhost:8000/api/auth/token/refresh/', {
        method: 'POST',
        body: JSON.stringify({
            refresh: refreshToken
        }),
        headers: {
            'Accept': 'application/json',
            'Content-Type': 'application/json'
        }
    })
        .then(response => response.json())
        .then((json) => {
            console.log('Response - Refresh:', json);

            if (json.access) {
                cookies().set('session_access_token', json.access, {
                    httpOnly: true,
                    secure: false,
                    maxAge: 60 * 60, // 60 minutes
                    path: '/'
                });

                return json.access;
            } else {
                resetAuthCookies();
            }
        })
        .catch((error) => {
            console.log('error', error);

            resetAuthCookies();
            //ADDED
            return null
        })

    return token;
}

export async function handleLogin(userId: string, accessToken: string, refreshToken: string) {
    cookies().set('session_userid', userId, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7, // One week
        path: '/'
    });

    cookies().set('session_access_token', accessToken, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60, // 60 minutes
        path: '/'
    });

    cookies().set('session_refresh_token', refreshToken, {
        httpOnly: true,
        secure: false,
        maxAge: 60 * 60 * 24 * 7, // One week
        path: '/'
    });
}

// export async function resetAuthCookies() {
//     cookies().set('session_userid', '');
//     cookies().set('session_access_token', '');
//     cookies().set('session_refresh_token', '');
// }

// BETTER
export async function resetAuthCookies() {
    cookies().set('session_userid', '', { maxAge: 0, path: '/' });
    cookies().set('session_access_token', '', { maxAge: 0, path: '/' });
    cookies().set('session_refresh_token', '', { maxAge: 0, path: '/' });
}

//
// Get data

export async function getUserId() {
    const userId = cookies().get('session_userid')?.value
    return userId ? userId : null
}

// problem with the getter below
// A “getter” is doing network I/O
// It mutates cookies indirectly
// It can trigger refresh multiple times across concurrent requests

export async function getAccessToken() {
    let accessToken = cookies().get('session_access_token')?.value;

    if (!accessToken) {
        accessToken = await handleRefresh();
    }

    return accessToken;
}

// FIXES - SEPARATE INTO 2 FUNCTIONS: getAccessToken & getValidAccessToken
// reads cookie only, no side effects, deterministic, safe to call anywhere, any time
// export async function getAccessToken() {
//     return cookies().get('session_access_token')?.value || null;
// }

// export async function getValidAccessToken() {
//     let token = await getAccessToken();

//     // if (!token) {
//     //     token = await handleRefresh();
//     // }

//     if (!token || isExpired(token)) {
//         token = await handleRefresh();
//     }

//     return token;
// }

function isExpired(token: string) {
    const payload = JSON.parse(atob(token.split('.')[1]));
    return payload.exp * 1000 < Date.now();
}

export async function getRefreshToken() {
    let refreshToken = cookies().get('session_refresh_token')?.value;

    return refreshToken;
}