import { describe, expect, it } from 'vitest';
import { apiBoletas, apiProductos, apiUsuarios } from './api';

describe('API local', () => {
  it('connects each API client to its local service', () => {
    expect(apiUsuarios.defaults.baseURL).toBe('http://localhost:8081');
    expect(apiProductos.defaults.baseURL).toBe('http://localhost:8082');
    expect(apiBoletas.defaults.baseURL).toBe('http://localhost:8083');
  });
});
