import { Injectable, computed, signal } from '@angular/core';
import { Apollo } from 'apollo-angular';
import { gql } from 'apollo-angular';

const LOGIN_MUTATION = gql`
mutation Login($email: String!, $password: String!) {
  login(input: { email: $email, password: $password }) {
    accessToken
    refreshToken
  }
}`;

const REFRESH_MUTATION = gql`
mutation Refresh($refresh: String!) {
  refreshToken(input: { refreshToken: $refresh }) {
    accessToken
    refreshToken
  }
}`;

@Injectable({ providedIn: 'root' })
export class AuthService {
  private accessToken = signal<string | null>(null);
  private role = signal<'Admin' | 'Manager' | 'User' | null>(null);

  isAuthenticated = computed(() => !!this.accessToken());
  userRole = computed(() => this.role());

  constructor(private apollo: Apollo) {
    const stored = localStorage.getItem('access_token');
    const role = localStorage.getItem('role');
    if (stored) this.accessToken.set(stored);
    if (role) this.role.set(role as any);
  }

  async login(email: string, password: string) {
    const res = await this.apollo.mutate<any>({
      mutation: LOGIN_MUTATION,
      variables: { email, password }
    }).toPromise();
    const tokens = res?.data?.login;
    if (tokens?.accessToken) {
      this.setTokens(tokens.accessToken, tokens.refreshToken);
      // simples decode role (payload JWT simulado sem validação real no client)
      try {
        const payload = JSON.parse(atob(tokens.accessToken.split('.')[1]));
        if (payload && payload['role']) {
          this.role.set(payload['role']);
          localStorage.setItem('role', payload['role']);
        }
      } catch {}
    }
  }

  async refresh() {
    const refresh = localStorage.getItem('refresh_token');
    if (!refresh) return;
    const res = await this.apollo.mutate<any>({
      mutation: REFRESH_MUTATION,
      variables: { refresh }
    }).toPromise();
    const tokens = res?.data?.refreshToken;
    if (tokens?.accessToken) {
      this.setTokens(tokens.accessToken, tokens.refreshToken);
    }
  }

  logout() {
    this.accessToken.set(null);
    this.role.set(null);
    localStorage.removeItem('access_token');
    localStorage.removeItem('refresh_token');
    localStorage.removeItem('role');
  }

  get token(): string | null {
    return this.accessToken();
  }

  private setTokens(access: string, refresh: string) {
    this.accessToken.set(access);
    localStorage.setItem('access_token', access);
    if (refresh) localStorage.setItem('refresh_token', refresh);
  }
}


