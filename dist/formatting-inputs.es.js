import React, { useMemo, useRef } from "react";
// src/components/helpers.ts
const createChangeEventManipulator = (ref, manipulator, onChange) => {
	return (e) => {
		const current = ref.current;
		if (current) manipulator(current, "change");
		if (onChange) onChange(e);
	};
};
const createBlurEventManipulator = (ref, manipulator, onBlur) => {
	return (e) => {
		const current = ref.current;
		if (current) manipulator(current, "blur");
		if (onBlur) onBlur(e);
	};
};
// src/components/BlocksRangeInput/blocksRangeHelpers.ts
const defaultSeparator = " ";
const getSignificantSeparators = (options) => {
	const { blocks = [], separators = [], overflow = false } = options;
	const offset = overflow ? 0 : 1;
	return blocks.length - offset > separators.length ? [...separators, defaultSeparator] : separators;
};
const removeBlocksRangeFormat = (chars, separators, range) => {
	if (range) chars = chars.filter((c) => range.test(c));
	return chars.filter((char) => !(separators || [defaultSeparator]).includes(char));
};
const addBlocksRangeFormat = (chars, blocks, separators, overflow, addTrailingSeparator) => {
	if (!blocks || blocks.length === 0) return chars.join("");
	const chunked = blocks.map((block, i) => {
		const part = chars.splice(0, block);
		const isFullBlock = part.length === block;
		const isLastBlock = i === blocks.length - 1;
		const hasNextPart = chars.length;
		if (!isLastBlock && hasNextPart || isFullBlock && addTrailingSeparator && !isLastBlock) {
			const separator = (separators || [])[i] ?? defaultSeparator;
			part.push(separator);
		}
		return part.join("");
	});
	if (overflow && chars.length) {
		chunked.push((separators || [])[blocks.length] || defaultSeparator);
		chunked.push(chars.join(""));
	}
	return chunked.join("");
};
const formatBlocksRange = (value, options, addTrailingSeparator) => {
	const chars = (value || "").split("");
	const blocks = options.blocks || [];
	const separators = getSignificantSeparators(options);
	const unformatted = removeBlocksRangeFormat(chars, separators, options.range);
	return addBlocksRangeFormat(unformatted, blocks, separators, options.overflow ?? false, addTrailingSeparator ?? false);
};
const hasFullLengthOrMore = (value, options) => {
	const fullLength = (options.blocks ?? []).reduce((acc, block) => acc + block, 0) + new Array((Math.max((options.blocks ?? []).length - 1), 0)).fill("").reduce((acc, _, i) => {
		return acc + ((options.separators ?? [])[i] ?? defaultSeparator).length;
	}, 0);
	return value.length >= fullLength;
};
const checkShouldAddTrailingSeparator = (value, options, eventType, didAdd, isAtLastPosition) => {
	if (eventType === "change") return didAdd && isAtLastPosition;
	if (eventType === "blur") {
		const isLastSeparator = (options.separators ?? [defaultSeparator]).includes(value[value.length - 1]);
		return !hasFullLengthOrMore(value, options) && isLastSeparator;
	}
	return false;
};
// src/components/BlocksRangeInput/BlocksRangeInput.tsx
const formattedInputManipulator = (defaultValue, options) => {
	let prevValue = defaultValue;
	return (input, event) => {
		const { value, selectionStart, selectionEnd } = input;
		const didAdd = prevValue.length < value.length;
		const isCursorAtLastPosition = value.length === selectionStart && value.length === selectionEnd;
		const addTrailingSeparator = checkShouldAddTrailingSeparator(value, options, event, didAdd, isCursorAtLastPosition);
		const formatted = formatBlocksRange(value, options, addTrailingSeparator);
		input.value = formatted;
		if (event === "change") {
			if (isCursorAtLastPosition) {
				input.selectionStart = formatted.length;
				input.selectionEnd = formatted.length;
			} else {
				input.selectionStart = selectionStart;
				input.selectionEnd = selectionEnd;
			}
		}
		prevValue = input.value;
	};
};
const BlocksRangeInput = ({ options, defaultValue, onChange, onBlur, ...props }) => {
	const formattedDefaultValue = useMemo(() => formatBlocksRange(defaultValue ? `${defaultValue}` : "", options, false), [defaultValue, options]);
	const manipulator = useMemo(() => formattedInputManipulator(formattedDefaultValue, options), [formattedDefaultValue, options]);
	const inputRef = useRef(null);
	return /* @__PURE__ */ React.createElement("input", {
		ref: inputRef,
		defaultValue: formattedDefaultValue ?? "",
		onChange: createChangeEventManipulator(inputRef, manipulator, onChange),
		onBlur: createBlurEventManipulator(inputRef, manipulator, onBlur),
		...props
	});
};
// src/components/BlocksRangeInput/index.ts
var BlocksRangeInput_default = BlocksRangeInput;
// src/components/NumberInput/numberHelpers.ts
const DEFAULT_DELIMITER = ".";
const DEFAULT_SEPARATOR = " ";
const DEFAULT_DECIMALS = 0;
const DEFAULT_PAD_DECIMALS = false;
const formatDiscreteNumberPart = (value, separator, addZeroIfEmpty, shouldStripLeadingZeros) => {
	return (shouldStripLeadingZeros ? value.replace(/^0+/, "") || "0" : value).split("").reverse().reduce((acc, char, idx) => {
		return `${char}${idx % 3 === 0 && idx > 0 ? separator : ""}${acc}`;
	}, "") || (addZeroIfEmpty ? "0" : "");
};
const formatDecimalNumberPart = (value, decimals, padDecimals) => {
	const cut = value.substring(0, decimals);
	if (padDecimals) return cut.padEnd(decimals, "0");
	return cut;
};
const formatNumber = (value, options, event) => {
	if (value === "") return "";
	const { delimiter = DEFAULT_DELIMITER, separator = DEFAULT_SEPARATOR, decimals = DEFAULT_DECIMALS, padDecimals = DEFAULT_PAD_DECIMALS } = options;
	const hasDelimiter = value.includes(delimiter);
	const [discrete = "", decimal = ""] = value.split(delimiter).map((v) => v.replace(/\D/g, ""));
	if (!hasDelimiter && discrete === "" && decimal === "") return "";
	const shouldPadDecimals = event === "blur" && decimals > 0 && padDecimals;
	const decimalFormatted = formatDecimalNumberPart(decimal, decimals, shouldPadDecimals);
	const shouldAddDecimals = decimals > 0 && (hasDelimiter || shouldPadDecimals);
	return `${formatDiscreteNumberPart(discrete, separator, event === "blur" && shouldAddDecimals, event === "blur")}${shouldAddDecimals && !(event === "blur" && decimalFormatted === "") ? delimiter : ""}${decimalFormatted}`;
};
const checkDidRemoveDecimalDelimiter = (oldValue, value, options) => {
	const { delimiter = DEFAULT_DELIMITER } = options;
	const oldWithoutDelimiter = oldValue.replace(delimiter, "");
	return oldValue.includes(delimiter) && oldWithoutDelimiter === value;
};
// src/components/NumberInput/NumberInput.tsx
const createNumberManipulator = (defaultValue, options) => {
	let prevValue = defaultValue;
	return (input, event) => {
		const { value, selectionStart, selectionEnd } = input;
		const didAdd = prevValue.length < value.length;
		const isCursorAtLastPosition = value.length === selectionStart && value.length === selectionEnd;
		const didRemoveDelimiter = checkDidRemoveDecimalDelimiter(prevValue, value, options);
		const formatted = formatNumber(value, options, event);
		input.value = formatted;
		if (event === "change") {
			if (isCursorAtLastPosition) {
				input.selectionStart = formatted.length;
				input.selectionEnd = formatted.length;
			} else if (didAdd) {
				input.selectionStart = (selectionStart || 0) + (formatted.length - value.length);
				input.selectionEnd = (selectionEnd || 0) + (formatted.length - value.length);
			} else if (didRemoveDelimiter) {
				input.selectionStart = (selectionStart || 0) + 1;
				input.selectionEnd = (selectionEnd || 0) + 1;
			} else {
				input.selectionStart = selectionStart;
				input.selectionEnd = selectionEnd;
			}
		}
		prevValue = input.value;
	};
};
const NumberInput = ({ options, defaultValue, onChange, onBlur, ...props }) => {
	const formattedDefaultValue = useMemo(() => formatNumber(defaultValue ? `${defaultValue}` : "", options, "blur"), [defaultValue, options]);
	const manipulator = useMemo(() => createNumberManipulator(formattedDefaultValue, options), [formattedDefaultValue, options]);
	const inputRef = useRef(null);
	return /* @__PURE__ */ React.createElement("input", {
		ref: inputRef,
		defaultValue: formattedDefaultValue ?? "",
		onChange: createChangeEventManipulator(inputRef, manipulator, onChange),
		onBlur: createBlurEventManipulator(inputRef, manipulator, onBlur),
		inputMode: "decimal",
		style: { textAlign: "right" },
		...props
	});
};
// src/components/NumberInput/index.ts
var NumberInput_default = NumberInput;
export { BlocksRangeInput_default as BlocksRangeInput, NumberInput_default as NumberInput };
