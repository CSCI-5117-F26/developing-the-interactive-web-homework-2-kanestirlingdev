<script lang="ts">
  import { authClient } from '#lib/auth.client.js';

  let loading = $state(false);

  async function signIn() {
    loading = true;
    await authClient.signIn.social({ provider: 'github', callbackURL: '/todos' });
  }
</script>

<main>
  <h1>Kane's To-Do App</h1>
  <p>Simple tracking of task that are buggying you</p>

  <button onclick={signIn} disabled={loading}>
    {loading ? 'Redirecting to GitHub…' : 'Sign in with GitHub'}
  </button>
</main>

<style>
  main {
    max-width: 32rem;
    margin: 6rem auto;
    text-align: center;
    font-family: system-ui, sans-serif;
  }
  button {
    padding: 0.75rem 1.5rem;
    font-size: 1rem;
    cursor: pointer;
  }
</style>