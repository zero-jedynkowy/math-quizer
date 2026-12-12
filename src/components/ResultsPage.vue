<script setup lang="js">
    import { html } from 'lit';
    import { reactive } from 'vue';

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
    <onyks-table class="table" striped :columns="results.columns" :data="results.data"></onyks-table>
    <onyks-container align="end">
        <onyks-button class="btn">Return</onyks-button>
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
</style>