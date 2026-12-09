<script lang="ts">
  import { goto } from '$app/navigation';
  import { authClient } from '#lib/auth.client.js';

  let { data, children } = $props();

  async function logOut() {
    await authClient.signOut();
    await goto('/', { invalidateAll: true });
  }
</script>

{#if data.user}
  <header>
    <a class="brand" href="/todos">Kane's To-Do App</a>
    <nav>
      <a href="/todos">To-Do</a>
      <a href="/done">Done</a>
    </nav>
    <div class="user">
      <span>{data.user.name}</span>
      <button onclick={logOut}>Log out</button>
    </div>
  </header>
{/if}

<main>
  {@render children()}
</main>

<style>
  header { display: flex; align-items: center; gap: 1.5rem; padding: 0.75rem 1.5rem; border-bottom: 1px solid #ddd; font-family: system-ui, sans-serif; }
  .brand { font-weight: bold; text-decoration: none; color: inherit; }
  nav { display: flex; gap: 1rem; }
  .user { margin-left: auto; display: flex; gap: 0.75rem; align-items: center; }
  main { max-width: 40rem; margin: 2rem auto; padding: 0 1rem; font-family: system-ui, sans-serif; }
</style>
