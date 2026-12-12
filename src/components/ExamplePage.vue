<script setup lang="js">
    import { onMounted, ref } from 'vue';
    import katex from 'katex';
    import { computed } from 'vue';
    import 'katex/dist/katex.min.css';


    const renderedHtml = computed(() =>
        katex.renderToString("c = \\pm\\sqrt{a^2 + b^2}", 
        {
            throwOnError: false
        })
    );
</script>

<template>
    <onyks-container gap="m">
        <onyks-text>20/200</onyks-text>
        <onyks-loading-bar value="60" background="green" size="l" striped animated></onyks-loading-bar>
        <onyks-card heading="">
            <onyks-container gap="m">
                <onyks-header size="xl" v-html="renderedHtml" />
            </onyks-container>
        </onyks-card>
        <onyks-header>Answer</onyks-header>
        <form>
        <onyks-container gap="m">
            <onyks-textfield type="number"  class="textfield" size="l"></onyks-textfield>
            <onyks-card>
                <onyks-container gap="m" type="grid" cols="3">
                    <onyks-button block size="s" background="error">End</onyks-button>
                    <onyks-button block size="s" background="warning">Skip</onyks-button>
                    <onyks-button block size="s" background="success">Continue</onyks-button>
                </onyks-container>
            </onyks-card>
        </onyks-container>
        </form>
        <onyks-container align="end">
            <onyks-button>Return</onyks-button>
        </onyks-container>
    </onyks-container>
</template>

<style scoped>
    .textfield
    {
        width: 100%;
    }
</style>