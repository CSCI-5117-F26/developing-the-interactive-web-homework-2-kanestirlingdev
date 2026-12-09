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
  <nav class="navbar has-shadow">
    <div class="navbar-brand">
      <a class="navbar-item" href="/todos"><strong>Kane's To-Do App</strong></a>
      <a class="navbar-item" href="/todos">To-Do</a>
      <a class="navbar-item" href="/done">Done</a>
      <div class="navbar-item">
        <button class="button is-small" onclick={logOut}>Log out</button>
      </div>
    </div>
  </nav>
{/if}

<section class="section">
  <div class="container">
    {@render children()}
  </div>
</section>