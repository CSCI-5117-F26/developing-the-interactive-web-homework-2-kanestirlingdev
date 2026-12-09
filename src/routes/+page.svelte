<script lang="ts">
  import { authClient } from '#lib/auth.client.js';
  let { data } = $props();
</script>

<h1>Kane's To-Do App</h1>

{#if data.user}
  <p>Logged in as {data.user.name} ({data.user.email})</p>
  <button onclick={async () => { await authClient.signOut(); location.reload(); }}>
    Sign out
  </button>
{:else}
  <button onclick={() => authClient.signIn.social({ provider: 'github', callbackURL: '/' })}>
    Sign in with GitHub
  </button>
{/if}