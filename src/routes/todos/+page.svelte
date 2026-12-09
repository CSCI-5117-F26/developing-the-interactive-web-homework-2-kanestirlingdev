<script lang="ts">
  let { data } = $props();
</script>

<h1 class="title">My To-do List</h1>

<form method="POST" action="?/create" class="field has-addons">
  <div class="control is-expanded">
    <input class="input" name="text" placeholder="Add task to do here?" required />
  </div>
  <div class="control">
    <button class="button is-primary">Add</button>
  </div>
</form>

{#each data.todos as todo}
  <div class="box is-flex is-align-items-center">
    <form method="POST" action="?/done">
      <input type="hidden" name="id" value={todo.id} />
      <button class="button is-small mr-3">Done</button>
    </form>
    <a href="/todo/{todo.id}" class="one-line">{todo.text}</a>
  </div>
{:else}
  <p>You need to add a TASK!!</p>
{/each}

<a href="/done">View done items</a>

<style>
  .one-line { overflow: hidden; white-space: nowrap; text-overflow: ellipsis; min-width: 0; }
</style>