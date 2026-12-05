import React from "react";
type BlocksRangeInputOptions = {
  blocks?: number[];
  separators?: string[];
  overflow?: boolean;
  range?: RegExp;
};
interface BlocksRangeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  options: BlocksRangeInputOptions;
}
declare const BlocksRangeInput: ({ options, defaultValue, onChange, onBlur, ...props }: BlocksRangeInputProps) => React.JSX.Element;
type NumberInputOptions = {
  padDecimals?: boolean;
  decimals?: number;
  delimiter?: "." | ",";
  separator?: string;
};
interface NumberInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  options: NumberInputOptions;
}
declare const NumberInput: ({ options, defaultValue, onChange, onBlur, ...props }: NumberInputProps) => React.JSX.Element;
export { BlocksRangeInput, type BlocksRangeInputProps, NumberInput, type NumberInputProps };