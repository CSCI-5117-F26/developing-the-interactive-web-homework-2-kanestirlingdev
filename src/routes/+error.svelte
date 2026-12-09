<script lang="ts">
  import { page } from '$app/state';
</script>

<div class="has-text-centered mt-6">
  <h1 class="title is-1">{page.status}</h1>
  <p class="subtitle">{page.status === 404 ? 'Page not found' : page.error?.message}</p>
  <a class="button is-primary" href="/todos">Back to the To-DOOOO List</a>
</div>