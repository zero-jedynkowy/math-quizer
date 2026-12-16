<script setup lang="js">
    import { html } from 'lit';
    import { unsafeHTML } from 'lit/directives/unsafe-html.js';
    import katexStyles from 'katex/dist/katex.min.css?inline';
    import katex from 'katex';
    import { computed, reactive, ref } from 'vue';

    const emit = defineEmits(['return']);
    const results = defineModel('results', {default: () => []})
    const settings = defineModel('settings', {default: () => []})
    const infoTiles = computed(() =>
    {
        const totalExercises = settings.value.numberOfExercises
        const correctAnswers = results.value.filter((exercise) => exercise.isCorrect).length
        const efficiency = totalExercises > 0
            ? (correctAnswers / totalExercises * 100).toFixed(2)
            : '0.00'
        const efficiencyRaw = correctAnswers + '/' + totalExercises
        return {
            operation: settings.value.operation.toUpperCase(),
            numberOfExercises: totalExercises,
            efficiency: efficiency + '%',
            efficiencyRaw: efficiencyRaw
        }
    })

    const columns = reactive([
        { 
            key: 'index', 
            label: 'No.', 
            sortable: true, 
        },
        {
            key: 'correctResult',
            label: 'Correct Answer',
            sortable: true,
        },
        {
            key: 'hasUserAnswer',
            hidden: true
        },
        {
            key: 'latex',
            hidden: true
        },
        {
            key: 'userAnswer',
            label: 'User Answer',
            sortable: true,
        },
        {
            key: 'isCorrect',
            label: 'Is Correct?',
            sortable: true,
            align: 'center',
            render: (value) => html`<onyks-tag size="m" variant="soft" background=${value ? 'success' : 'error'}>${value ? 'Yes' : 'No'}</onyks-tag>`
        }
    ])

    const detailsTemplate = ref((row) => html`
        <style>${katexStyles}</style>
        ${unsafeHTML(katex.renderToString(row.latex + ' =' + row.correctResult, 
        {
            throwOnError: false
        }))}
    `)
</script>

<template>
    <onyks-container type="stack" gap="m">
        <onyks-container type="grid" cols="4" gap="m" mobile-breakpoint="500">
            <onyks-card heading="Efficiency" subcols="2" heading-size="l">
                <onyks-container align="" justify="center" class="efficiency-container">
                    <onyks-header size="4xl">{{ infoTiles.efficiency }}</onyks-header>
                    <onyks-header size="s">{{ infoTiles.efficiencyRaw }}</onyks-header>
                </onyks-container>
            </onyks-card>
            <onyks-container subcols="2" type="grid" gap="m">
                <onyks-card heading="Mode" heading-size="l">
                    <onyks-header size="m">{{ infoTiles.operation }}</onyks-header>
                </onyks-card>
                <onyks-card heading="Number of Exercises" heading-size="l">
                    <onyks-header size="m">{{ infoTiles.numberOfExercises }}</onyks-header>
                </onyks-card>
            </onyks-container>
        </onyks-container>
        <onyks-table class="table" striped :columns="columns" :data="results" expandable :expandedTemplate="detailsTemplate" max-height="300px"></onyks-table>
        <onyks-container align="end">
            <onyks-button class="btn" @click="emit('return')">Return</onyks-button>
        </onyks-container>
    </onyks-container>
</template>

<style scoped>
    .table
    {
        height: 300px;
    }

    .btn
    {
        min-width: 100px;
    }

    .efficiency-container
    {
        height: 100%;
    }
</style>