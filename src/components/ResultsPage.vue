<script setup lang="js">
    import { html } from 'lit';
    import { reactive } from 'vue';

    const emit = defineEmits(['return']);

    const results = reactive({
        columns:
        [
            { 
                key: 'index', 
                label: 'No.', 
                sortable: true, 
            },
            {
                key: 'correct-answer',
                label: 'Correct Answer',
                sortable: true,
            },
            {
                key: 'user-answer',
                label: 'User Answer',
                sortable: true,
            },
            {
                key: 'is-correct',
                label: 'Is Correct?',
                sortable: true,
                align: 'center',
                render: (value) => html`<onyks-tag size="s" variant="soft" background=${value ? 'success' : 'error'}>${value ? 'Yes' : 'No'}</onyks-tag>`
            }
        ],
        data: 
        [
            {
                index: 1,
                'correct-answer': '5',
                'user-answer': '5',
                'is-correct': true
            }
        ]
    })
</script>

<template>
    <onyks-container type="stack" gap="m">
        <onyks-container type="grid" cols="4" gap="m" mobile-breakpoint="500">
            <onyks-card heading="Efficiency" subcols="2" heading-size="l">
                <onyks-container align="" justify="center" class="efficiency-container">
                    <onyks-header size="4xl">80%</onyks-header>
                    <onyks-header size="s">22/2212</onyks-header>
                </onyks-container>
            </onyks-card>
            <onyks-container subcols="2" type="grid" gap="m">
                <onyks-card heading="Mode" heading-size="l">
                    <onyks-header size="m">Addition</onyks-header>
                </onyks-card>
                <onyks-card heading="Number of Exercises" heading-size="l">
                    <onyks-header size="m">5</onyks-header>
                </onyks-card>
            </onyks-container>


        </onyks-container>
        <onyks-table class="table" striped :columns="results.columns" :data="results.data"></onyks-table>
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