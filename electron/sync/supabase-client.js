function createSupabaseClient({ projectUrl, publishableKey, fetchImpl = fetch }) {
  const baseUrl = projectUrl.replace(/\/+$/, '');

  async function request(path, { method = 'POST', body, accessToken } = {}) {
    const response = await fetchImpl(`${baseUrl}${path}`, {
      method,
      headers: {
        apikey: publishableKey,
        ...(accessToken ? { Authorization: `Bearer ${accessToken}` } : {}),
        ...(body === undefined ? {} : { 'Content-Type': 'application/json' })
      },
      ...(body === undefined ? {} : { body: JSON.stringify(body) })
    });
    const responseText = await response.text();
    let data = null;
    if (responseText) {
      try {
        data = JSON.parse(responseText);
      } catch {
        throw new Error('The sync service returned an invalid response.');
      }
    }
    if (!response.ok) {
      const message = data && (
        data.msg ||
        data.message ||
        data.error_description ||
        data.error
      );
      throw new Error(typeof message === 'string' ? message : 'The sync service request failed.');
    }
    return data;
  }

  return {
    signIn(email, password) {
      return request('/auth/v1/token?grant_type=password', {
        body: { email, password }
      });
    },

    refresh(refreshToken) {
      return request('/auth/v1/token?grant_type=refresh_token', {
        body: { refresh_token: refreshToken }
      });
    },

    signOut(accessToken) {
      return request('/auth/v1/logout', { accessToken });
    },

    applyRecords(records, accessToken) {
      return request('/rest/v1/rpc/apply_sync_records', {
        body: { p_records: records },
        accessToken
      });
    },

    pullRecords(afterSequence, limit, accessToken) {
      return request('/rest/v1/rpc/pull_sync_records', {
        body: { p_after_seq: afterSequence, p_limit: limit },
        accessToken
      });
    }
  };
}

module.exports = { createSupabaseClient };
