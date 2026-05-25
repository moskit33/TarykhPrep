<script setup>
import { computed, ref } from 'vue';
import questionBank from './data/questions.json';
import { languages, uiText } from './data/ui';

const TEST_SIZE = 25;

const language = ref('ru');
const started = ref(false);
const finished = ref(false);
const currentIndex = ref(0);
const selectedOptionId = ref('');
const answers = ref([]);
const testQuestions = ref([]);

const t = computed(() => uiText[language.value]);
const totalQuestions = computed(() => testQuestions.value.length);
const currentQuestion = computed(() => testQuestions.value[currentIndex.value]);
const progress = computed(() => {
  if (!totalQuestions.value) return 0;
  return ((currentIndex.value + 1) / totalQuestions.value) * 100;
});

const correctCount = computed(() => {
  return answers.value.filter((answer) => answer.selectedOptionId === answer.correctOptionId).length;
});

const scorePercent = computed(() => {
  if (!totalQuestions.value) return 0;
  return Math.round((correctCount.value / totalQuestions.value) * 100);
});

const grade = computed(() => {
  if (scorePercent.value >= 90) return '5';
  if (scorePercent.value >= 75) return '4';
  if (scorePercent.value >= 55) return '3';
  return '2';
});

const mistakes = computed(() => {
  return answers.value.filter((answer) => answer.selectedOptionId !== answer.correctOptionId);
});

function localizeQuestion(question) {
  return question.translations[language.value] ?? question.translations.ru;
}

function localizeOption(option) {
  return option.translations[language.value] ?? option.translations.ru;
}

function getOption(question, optionId) {
  return question.options.find((option) => option.id === optionId);
}

function shuffleItems(items) {
  return [...items]
    .map((item) => ({ item, sort: Math.random() }))
    .sort((a, b) => a.sort - b.sort)
    .map(({ item }) => item);
}

function startTest() {
  testQuestions.value = shuffleItems(questionBank).slice(0, TEST_SIZE);
  answers.value = [];
  currentIndex.value = 0;
  selectedOptionId.value = '';
  finished.value = false;
  started.value = true;
}

function submitAnswer() {
  if (!selectedOptionId.value || !currentQuestion.value) return;

  answers.value.push({
    question: currentQuestion.value,
    selectedOptionId: selectedOptionId.value,
    correctOptionId: currentQuestion.value.correctOptionId,
  });

  if (currentIndex.value === totalQuestions.value - 1) {
    finished.value = true;
    return;
  }

  currentIndex.value += 1;
  selectedOptionId.value = '';
}
</script>

<template>
  <main class="min-h-screen bg-paper">
    <section class="border-b border-ink/10 bg-white">
      <div class="mx-auto flex max-w-6xl flex-col gap-5 px-4 py-5 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.16em] text-clay">{{ t.appName }}</p>
          <h1 class="mt-2 max-w-3xl text-2xl font-bold text-ink sm:text-4xl">{{ t.subtitle }}</h1>
        </div>

        <div class="flex items-center gap-3">
          <span class="text-sm font-medium text-ink/70">{{ t.language }}</span>
          <div class="grid grid-cols-3 rounded-lg border border-ink/15 bg-paper p-1">
            <button
              v-for="item in languages"
              :key="item.code"
              type="button"
              class="rounded-md px-3 py-2 text-sm font-bold transition sm:px-4"
              :class="language === item.code ? 'bg-ink text-white shadow-sm' : 'text-ink/70 hover:bg-white'"
              :aria-pressed="language === item.code"
              @click="language = item.code"
            >
              {{ item.label }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[320px_1fr] lg:px-8">
      <aside class="rounded-lg border border-ink/10 bg-white p-5 shadow-sm lg:sticky lg:top-6 lg:h-fit">
        <div class="flex items-center justify-between">
          <span class="text-sm font-semibold text-ink/65">{{ t.question }}</span>
          <span class="rounded-full bg-lake/10 px-3 py-1 text-sm font-bold text-lake">
            {{ finished ? totalQuestions : Math.min(currentIndex + 1, totalQuestions || 1) }} {{ t.of }} {{ totalQuestions || TEST_SIZE }}
          </span>
        </div>

        <div class="mt-5 h-2 overflow-hidden rounded-full bg-ink/10">
          <div class="h-full rounded-full bg-lake transition-all" :style="{ width: `${finished ? 100 : progress}%` }"></div>
        </div>

        <dl class="mt-6 grid grid-cols-2 gap-3">
          <div class="rounded-lg bg-paper p-4">
            <dt class="text-xs font-semibold uppercase tracking-wide text-ink/55">{{ t.score }}</dt>
            <dd class="mt-1 text-2xl font-bold text-ink">{{ correctCount }}/{{ totalQuestions || 0 }}</dd>
          </div>
          <div class="rounded-lg bg-paper p-4">
            <dt class="text-xs font-semibold uppercase tracking-wide text-ink/55">{{ t.result }}</dt>
            <dd class="mt-1 text-2xl font-bold text-clay">{{ finished ? grade : '-' }}</dd>
          </div>
        </dl>

        <button
          type="button"
          class="mt-6 w-full rounded-lg bg-clay px-5 py-3 font-bold text-white shadow-sm transition hover:bg-clay/90 disabled:cursor-not-allowed disabled:bg-ink/25"
          @click="startTest"
        >
          {{ started ? t.restart : t.start }}
        </button>
      </aside>

      <section class="min-w-0">
        <div v-if="!questionBank.length" class="rounded-lg border border-ink/10 bg-white p-8 text-center shadow-sm">
          <p class="text-lg font-semibold text-ink">{{ t.empty }}</p>
        </div>

        <div v-else-if="!started" class="overflow-hidden rounded-lg border border-ink/10 bg-white shadow-soft">
          <div class="grid gap-0 lg:grid-cols-[1fr_280px]">
            <div class="p-6 sm:p-8">
              <p class="text-sm font-semibold uppercase tracking-[0.16em] text-sage">Flashcards</p>
              <h2 class="mt-3 text-3xl font-bold text-ink sm:text-5xl">25</h2>
              <p class="mt-3 max-w-2xl text-base leading-7 text-ink/70">
                {{ t.subtitle }}
              </p>
              <button
                type="button"
                class="mt-8 rounded-lg bg-ink px-6 py-3 font-bold text-white shadow-sm transition hover:bg-ink/90"
                @click="startTest"
              >
                {{ t.start }}
              </button>
            </div>
            <div class="min-h-64 bg-[url('/images/history-panel.svg')] bg-cover bg-center"></div>
          </div>
        </div>

        <article v-else-if="!finished && currentQuestion" class="rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-7">
          <div class="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.16em] text-lake">
                {{ t.question }} {{ currentIndex + 1 }}
              </p>
              <h2 class="mt-3 text-2xl font-bold leading-tight text-ink sm:text-3xl">
                {{ localizeQuestion(currentQuestion).question }}
              </h2>
            </div>
            <span class="rounded-full bg-gold/15 px-3 py-1 text-sm font-bold text-ink">{{ t.chooseAnswer }}</span>
          </div>

          <div class="mt-7 grid gap-4 md:grid-cols-2">
            <button
              v-for="option in currentQuestion.options"
              :key="option.id"
              type="button"
              class="answer-card"
              :class="selectedOptionId === option.id ? 'border-lake ring-2 ring-lake/35' : 'border-ink/10'"
              @click="selectedOptionId = option.id"
            >
              <img :src="option.image" :alt="localizeOption(option)" class="h-auto w-28 shrink-0 object-cover sm:w-32" />
              <span class="flex min-w-0 flex-1 items-center p-4 text-base font-bold leading-snug text-ink sm:text-lg">
                {{ localizeOption(option) }}
              </span>
              <span
                class="absolute right-3 top-3 h-4 w-4 rounded-full border"
                :class="selectedOptionId === option.id ? 'border-lake bg-lake' : 'border-ink/25 bg-white'"
              ></span>
            </button>
          </div>

          <div class="mt-7 flex justify-end">
            <button
              type="button"
              class="rounded-lg bg-lake px-6 py-3 font-bold text-white shadow-sm transition hover:bg-lake/90 disabled:cursor-not-allowed disabled:bg-ink/25"
              :disabled="!selectedOptionId"
              @click="submitAnswer"
            >
              {{ currentIndex === totalQuestions - 1 ? t.finish : t.next }}
            </button>
          </div>
        </article>

        <article v-else class="rounded-lg border border-ink/10 bg-white p-5 shadow-soft sm:p-7">
          <div class="grid gap-4 sm:grid-cols-[1fr_auto] sm:items-start">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.16em] text-sage">{{ t.result }}</p>
              <h2 class="mt-3 text-4xl font-bold text-ink sm:text-6xl">{{ grade }}</h2>
              <p class="mt-3 text-lg font-semibold text-ink/75">{{ t.score }}: {{ correctCount }}/{{ totalQuestions }} ({{ scorePercent }}%)</p>
            </div>
            <button
              type="button"
              class="rounded-lg bg-ink px-5 py-3 font-bold text-white shadow-sm transition hover:bg-ink/90"
              @click="startTest"
            >
              {{ t.restart }}
            </button>
          </div>

          <section class="mt-8">
            <h3 class="text-2xl font-bold text-ink">{{ t.mistakes }}</h3>
            <p v-if="!mistakes.length" class="mt-4 rounded-lg bg-sage/10 p-4 font-semibold text-sage">{{ t.noMistakes }}</p>

            <div v-else class="mt-4 space-y-4">
              <div v-for="mistake in mistakes" :key="mistake.question.id" class="rounded-lg border border-ink/10 bg-paper p-4">
                <p class="font-bold leading-snug text-ink">{{ localizeQuestion(mistake.question).question }}</p>
                <div class="mt-4 grid gap-3 md:grid-cols-2">
                  <div class="rounded-lg bg-white p-4">
                    <p class="text-xs font-semibold uppercase tracking-wide text-clay">{{ t.yourAnswer }}</p>
                    <p class="mt-2 font-bold text-ink">{{ localizeOption(getOption(mistake.question, mistake.selectedOptionId)) }}</p>
                  </div>
                  <div class="rounded-lg bg-white p-4">
                    <p class="text-xs font-semibold uppercase tracking-wide text-sage">{{ t.correctAnswer }}</p>
                    <p class="mt-2 font-bold text-ink">{{ localizeOption(getOption(mistake.question, mistake.correctOptionId)) }}</p>
                  </div>
                </div>
                <p class="mt-4 text-sm font-semibold text-ink/60">{{ t.explanation }}</p>
                <p class="mt-1 leading-7 text-ink/75">{{ localizeQuestion(mistake.question).explanation }}</p>
              </div>
            </div>
          </section>
        </article>
      </section>
    </section>
  </main>
</template>
