<script lang="ts">
  let { data } = $props();
</script>

<h1 class="title">Done <span class="tag is-success is-medium">✓</span></h1>

{#each data.todos as todo}
  <div class="box py-2 mb-2 is-flex is-align-items-center">
    <span class="tag is-success mr-3">✓</span>
    <a href="/todo/{todo.id}" class="one-line">{todo.text}</a>
  </div>
{:else}
  <p>Nothing completed... get to doing!</p>
{/each}

<a href="/todos">Back to my to-dos</a>

<style>
  .one-line { display: block; overflow: hidden; white-space: nowrap; text-overflow: ellipsis; }
</style>