import * as AppleAuthentication from 'expo-apple-authentication';
import * as AuthSession from 'expo-auth-session';
import * as WebBrowser from 'expo-web-browser';
import { Platform } from 'react-native';
import { saveData, loadData } from './storage';

WebBrowser.maybeCompleteAuthSession();

export interface AuthUser {
  provider: 'google' | 'apple';
  id: string;
  email?: string | null;
  name?: string | null;
}

const AUTH_KEY = '@pmh_auth_user';

export async function getStoredUser(): Promise<AuthUser | null> {
  return loadData<AuthUser>(AUTH_KEY);
}

export async function storeUser(user: AuthUser): Promise<void> {
  await saveData(AUTH_KEY, user);
}

export async function clearUser(): Promise<void> {
  const AsyncStorage = (await import('@react-native-async-storage/async-storage')).default;
  await AsyncStorage.removeItem(AUTH_KEY);
}

/**
 * Google Sign-In using expo-auth-session
 * Note: Requires Google Cloud Console OAuth client ID to be configured.
 * For MVP, we use a discovery document approach.
 */
const googleDiscovery = {
  authorizationEndpoint: 'https://accounts.google.com/o/oauth2/v2/auth',
  tokenEndpoint: 'https://oauth2.googleapis.com/token',
  revocationEndpoint: 'https://oauth2.googleapis.com/revoke',
};

export function useGoogleAuth() {
  // For MVP, using a placeholder client ID.
  // Replace with actual Google OAuth client ID in production.
  const redirectUri = AuthSession.makeRedirectUri({
    scheme: 'protein-megavitamin',
  });

  const [request, response, promptAsync] = AuthSession.useAuthRequest(
    {
      clientId: 'GOOGLE_CLIENT_ID_PLACEHOLDER',
      scopes: ['openid', 'profile', 'email'],
      redirectUri,
    },
    googleDiscovery
  );

  return { request, response, promptAsync };
}

/**
 * Apple Sign-In
 */
export async function signInWithApple(): Promise<AuthUser | null> {
  try {
    const credential = await AppleAuthentication.signInAsync({
      requestedScopes: [
        AppleAuthentication.AppleAuthenticationScope.FULL_NAME,
        AppleAuthentication.AppleAuthenticationScope.EMAIL,
      ],
    });

    const user: AuthUser = {
      provider: 'apple',
      id: credential.user,
      email: credential.email,
      name: credential.fullName
        ? `${credential.fullName.givenName || ''} ${credential.fullName.familyName || ''}`.trim()
        : null,
    };

    await storeUser(user);
    return user;
  } catch (e: any) {
    if (e.code === 'ERR_REQUEST_CANCELED') {
      return null;
    }
    throw e;
  }
}

export function isAppleAuthAvailable(): boolean {
  return Platform.OS === 'ios';
}
