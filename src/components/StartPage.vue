<script setup lang="js">
    const settings = {
        operation: 'addition',
        min: 0,
        max: 100,
        numberOfExercises: 10,
        maxTime: 60
    }
</script>


<template>
    <onyks-header size="4xl" underline>MathQuizer</onyks-header>
    <onyks-alert size="s" type="success">MathQuizer is a simple math quiz application. It allows you to practice addition, subtraction, multiplication, and division problems.</onyks-alert>
    <onyks-header underline size="l">Settings</onyks-header>
    <form>
        <onyks-container type="stack" gap="m">
            <onyks-container type="grid" cols="2" mobile-breakpoint="500" gap="m">
                <onyks-select name="Operation" required>
                    <onyks-select-option value="addition">Addition</onyks-select-option>
                    <onyks-select-option value="subtraction">Subtraction</onyks-select-option>
                    <onyks-select-option value="multiplication">Multiplication</onyks-select-option>
                    <onyks-select-option value="division">Division</onyks-select-option>
                </onyks-select>
                <onyks-container gap="m" type="stack">
                    <onyks-header>Min</onyks-header>
                    <onyks-textfield value="0" class="textfield" type="number" min="0"></onyks-textfield>
                    <onyks-header>Max</onyks-header>
                    <onyks-textfield value="100" class="textfield" type="number" max="100"></onyks-textfield>
                    <onyks-header>Number of Exercises</onyks-header>
                    <onyks-textfield value="10" class="textfield" type="number" min="1" max="100"></onyks-textfield>
                </onyks-container>
            </onyks-container>
            <onyks-header>Maximum time (in seconds) for each exercise</onyks-header>
            <onyks-textfield value="60" class="textfield" type="number" min="0"></onyks-textfield>
            <onyks-container gap="m" type="group" justify="end">
                <onyks-button type="reset" class="btn" variant="outline">Reset</onyks-button>
                <onyks-button type="submit" class="btn" background="green" variant="outline">Start</onyks-button>
            </onyks-container>
        </onyks-container>
    </form>
</template>

<style lang="css" scoped>
    .textfield 
    {
        width: 100%;
    }

    .btn
    {
        min-width: 100px;
    }
</style>    