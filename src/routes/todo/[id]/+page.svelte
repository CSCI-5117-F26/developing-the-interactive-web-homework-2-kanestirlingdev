<script lang="ts">
  let { data } = $props();
</script>

<h1 class="title">
  To-Do
  {#if data.todo.done}
    <span class="tag is-success is-medium">✓ Done</span>
  {/if}
</h1>

<form method="POST" action="?/save">
  <div class="field">
    <textarea class="textarea" name="text" rows="6" value={data.todo.text} required></textarea>
  </div>
  <div class="buttons">
    <button class="button is-primary">Save</button>
    {#if data.todo.done}
      <button class="button" formaction="?/undo">Undo</button>
    {:else}
      <button class="button is-success" formaction="?/done">Mark done</button>
    {/if}
  </div>
</form>