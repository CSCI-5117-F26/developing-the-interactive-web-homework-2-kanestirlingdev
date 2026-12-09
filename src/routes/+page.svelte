<script lang="ts">
  import { authClient } from '#lib/auth.client.js';

  let loading = $state(false);

  async function signIn() {
    loading = true;
    await authClient.signIn.social({ provider: 'github', callbackURL: '/todos' });
  }
</script>

<div class="has-text-centered mt-6">
  <h1 class="title is-1">Kane's To-Do App</h1>
  <p class="subtitle">Simple tracking of tasks that are bugging you</p>
  <button class="button is-primary is-medium" class:is-loading={loading} onclick={signIn}>
    Sign in with GitHub
  </button>
</div>