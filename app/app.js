const { createApp, ref, computed, watch } = Vue;
const storageKey = 'willow.app.tasks.v1';

createApp({
  components: { RefDemo },
  setup() {
    const draft = ref('');
    const saved = ref(true);
    const tasks = ref([
      { id: 1, text: '读一篇博客', done: true },
      { id: 2, text: '写下一个新点子', done: false }
    ]);

    try {
      const stored = JSON.parse(localStorage.getItem(storageKey));
      if (Array.isArray(stored)) tasks.value = stored;
    } catch {
      saved.value = false;
    }

    watch(tasks, () => {
      try {
        localStorage.setItem(storageKey, JSON.stringify(tasks.value));
        saved.value = true;
      } catch {
        saved.value = false;
      }
    }, { deep: true });

    const completed = computed(() => tasks.value.filter(task => task.done).length);

    function addTask() {
      const text = draft.value.trim();
      if (!text) return;
      tasks.value.push({ id: crypto.randomUUID(), text, done: false });
      draft.value = '';
    }

    function removeTask(id) {
      tasks.value = tasks.value.filter(task => task.id !== id);
    }

    return { draft, saved, tasks, completed, addTask, removeTask };
  }
}).mount('#app');
