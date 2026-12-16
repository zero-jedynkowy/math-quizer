<script setup lang="js">
    import { reactive, ref, computed, onMounted } from 'vue';
    import { compareUserAndRealResult, generateExample } from '@/utils';
    import 'katex/dist/katex.min.css';
    import katex from 'katex';

    const emit = defineEmits(['end', 'return'])
    const settings = defineModel('settings',{default: () => ({})});
    const results = defineModel('results', {default: () => ([])});
    const game = reactive(
    {
        index: 1,
        timeRemaining: 0,
        example:
        {
            latex: '',
            correctResult: 0,
            numbers: [],
        },
        saveExample()
        {
            let example = {}
            example.index = game.index
            example.latex = game.example.latex
            example.correctResult = game.example.correctResult
            if(typeof game.example.userAnswer == 'number')
            {
                example.userAnswer = game.example.userAnswer
                example.hasUserAnswer = true
                example.isCorrect = compareUserAndRealResult(example.userAnswer, example.correctResult)
            }
            else
            {
                example.userAnswer = 0
                example.hasUserAnswer = false
                example.isCorrect = false
            }
            results.value.push(example)
        },
        nextExample()
        {
            game.saveExample()
            if(game.index == settings.value.numberOfExercises)
            {
                game.resetTimer()
                emit('end')
            }
            else
            {
                game.resetTimer()
                game.index += 1
                game.example = {...generateExample(settings.value.operation, settings.value.min, settings.value.max, settings.value.numbersPerExercise, settings.value.floatingPointMode)}
                game.startTimer()
            }
            game.example.userAnswer = ''
            answerInput.value.focus()
        },
        resetTimer()
        {
            clearInterval(game.intervalId)
            game.timeRemaining = settings.value.maxTime;
        },
        startTimer()
        {
            game.resetTimer();
            game.intervalId = setInterval(() =>
            {
                if (game.timeRemaining > 0)
                {
                    game.timeRemaining -= 1;
                }

                if (game.timeRemaining <= 0)
                {
                    game.nextExample()
                }
            }, 1000);
        },
        end()
        {
            game.saveExample()
            game.resetTimer()
            emit('end')
        }
    })
    const exampleRender = computed(() =>
        katex.renderToString(game.example.latex, 
        {
            throwOnError: false
        })
    );
    const leavingDialog = ref(null)
    const answerInput = ref(null)
    
    game.example = {...generateExample(settings.value.operation, settings.value.min, settings.value.max, settings.value.numbersPerExercise, settings.value.floatingPointMode)}
    results.value = []

    onMounted(() => 
    {
        game.startTimer()
    })

    const handleEnter = (e) =>
    {
        if(e.key == 'Enter')
        {
            game.nextExample()
        }
    }
</script>

<template>
    <onyks-container gap="m" @keydown="handleEnter" ref="container" class="subcontainer">
        <onyks-loading-bar :value="game.timeRemaining" :max="settings.maxTime" background="green" size="l" striped animated></onyks-loading-bar>
        <onyks-card heading-size="l" :heading="`Exercise ${game.index} of ${settings.numberOfExercises}` ">
            <onyks-container gap="m" style="overflow-y: auto;" padding="m">
                <onyks-header style="width: 1000px;" size="xl" v-html="exampleRender" />
            </onyks-container>
        </onyks-card>
        <onyks-header>Answer</onyks-header>
        <onyks-container gap="m">
            <onyks-textfield ref="answerInput" v-model="game.example.userAnswer" step="0.001" type="number"  class="textfield" size="l" autocomplete = "off"></onyks-textfield>
            <onyks-card>
                <onyks-container gap="m" type="grid" cols="2">
                    <onyks-button block size="m" background="error" variant="outline" @click="game.end">End</onyks-button>
                    <onyks-button block size="m" background="success" variant="outline" @click="game.nextExample">Continue</onyks-button>
                </onyks-container>
            </onyks-card>
        </onyks-container>

        <onyks-container align="start">
            <onyks-button @click="leavingDialog.show" class="btn">Return</onyks-button>
        </onyks-container>

        <onyks-dialog heading="Cancel current game" ref="leavingDialog">
            <onyks-text>You are during the game. Do you want to leave it?</onyks-text>
            <onyks-button slot="footer" background="gray" dialog-close>Cancel</onyks-button>
            <onyks-button slot="footer" dialog-close  @click="emit('return')">Confirm</onyks-button>
        </onyks-dialog>
    </onyks-container>
</template>

<style scoped>
</style>