<script setup lang="js">
    import { reactive, ref, computed, onMounted } from 'vue';
    import { generateExample } from '@/utils';
    import 'katex/dist/katex.min.css';
    import katex from 'katex';

    const settings = defineModel('settings',
    {
        default: () => ({
            operation: 'addition',
            min: 0,
            max: 100,
            numberOfExercises: 10,
            maxTime: 60,
            numbersPerExercise: 2,
            floatingPointMode: false,
        })
    });

    const game = reactive(
    {
        index: 1,
        timeRemaining: 60,
        example: 
        {
            result: 0,
            latex: '',
            numbers: []
        }
    })

    onMounted(() => 
    {
        game.example = generateExample(settings.value.operation, settings.value.min, settings.value.max, settings.value.numbersPerExercise, settings.value.floatingPointMode);
    });

    const exampleRender = computed(() =>
        katex.renderToString(game.example.latex, 
        {
            throwOnError: false
        })
    );
</script>

<template>
    <onyks-container gap="m">
        <onyks-loading-bar :value="game.timeRemaining" :max="settings.maxTime" background="green" size="l" striped animated></onyks-loading-bar>
        <onyks-card heading-size="l" :heading="`Exercise ${game.index} of ${settings.numberOfExercises}` ">
            <onyks-container gap="m" style="overflow-y: auto;" padding="m">
                <onyks-header style="width: 1000px;" size="xl" v-html="exampleRender" />
            </onyks-container>
        </onyks-card>
        <onyks-header>Answer</onyks-header>
        <!-- <form> -->
            <onyks-container gap="m">
                <onyks-textfield step="0.001" type="number"  class="textfield" size="l" autocomplete = "off"></onyks-textfield>
                <onyks-card>
                    <onyks-container gap="m" type="grid" cols="2">
                        <onyks-button block size="m" background="error" variant="outline">End</onyks-button>
                        <onyks-button block size="m" background="success" variant="outline">Continue</onyks-button>
                    </onyks-container>
                </onyks-card>
            </onyks-container>
        <!-- </form> -->
        <onyks-container align="end">
            <onyks-button @click="emit('return')" class="btn">Return</onyks-button>
        </onyks-container>
    </onyks-container>
</template>

<style scoped>
    .textfield
    {
        width: 100%;
    }
</style>