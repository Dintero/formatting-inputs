import type { Meta, StoryFn } from "@storybook/react-vite";
import React from "react";

import NumberInput from "../components/NumberInput";

// More on default export: https://storybook.js.org/docs/react/writing-stories/introduction#default-export
export default {
    title: "Example/NumberInput",
    component: NumberInput,
    // More on argTypes: https://storybook.js.org/docs/react/api/argtypes
} as Meta<typeof NumberInput>;

// More on component templates: https://storybook.js.org/docs/react/writing-stories/introduction#using-args
const Template: StoryFn<typeof NumberInput> = (args) => (
    <NumberInput {...args} />
);

export const DefaultWithDecimals: typeof Template = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
DefaultWithDecimals.args = {
    options: {
        decimals: 2,
        padDecimals: false,
    },
    placeholder: "0.00",
};

export const Norwegian: typeof Template = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
Norwegian.args = {
    options: {
        decimals: 2,
        delimiter: ",",
        separator: ".",
        padDecimals: false,
    },
    placeholder: "1.000,00",
};

export const SwedishDanishFinish: typeof Template = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
SwedishDanishFinish.args = {
    options: {
        decimals: 2,
        delimiter: ",",
        separator: " ",
        padDecimals: false,
    },
    placeholder: "1 000,00",
};

export const English: typeof Template = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
English.args = {
    options: {
        decimals: 2,
        delimiter: ".",
        separator: ",",
        padDecimals: false,
    },
    placeholder: "1,000.00",
};

export const NoDecimals: typeof Template = Template.bind({});
// More on args: https://storybook.js.org/docs/react/writing-stories/args
NoDecimals.args = {
    options: {},
    placeholder: "0",
};
