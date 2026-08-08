<script>
  export let rgbString;
  export let textColor;
  export let hexString = '';
</script>

<style>
  .preview {
    padding: 2rem;
    border-radius: 12px;
    text-align: center;
    font-weight: 700;
    font-family: 'Courier New', monospace;
    box-shadow: 0 4px 18px rgba(0,0,0,0.08);
  }

  .codes {
    margin-top: 0.5rem;
    font-size: 0.95rem;
    opacity: 0.95;
  }
</style>

<div class="preview" style="background: {rgbString}; color: {textColor};">
  <div>{rgbString}</div>
  {#if hexString}
    <div class="codes">{hexString}</div>
  {/if}
  <slot />
</div>
