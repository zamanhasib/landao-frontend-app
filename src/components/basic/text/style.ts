import styled from 'styled-components'
import { GV } from 'utils/style.util';

export interface InlineTextPropsType {
	color?: string
	size?: string
	weight?: string
	mb?: string
	align?: 'left' | 'center' | 'right'
	display?: 'none' | 'block' | 'flex'
	maxW?: string
	minW?: string
	white?: 'nowrap' | 'wrap'
}

type QueryType = { [key: string]: Partial<InlineTextPropsType> };

export interface TextPropsType extends InlineTextPropsType {
	queries?: QueryType
}

const setStyle = ({
	color,
	size,
	weight,
	maxW,
	minW,
	mb,
	display,
	white,
	align
}: Partial<InlineTextPropsType>) => {
	return `
		${color ? `color:				var(--${color});` : ``}
		${white ? `white-space:				${white};` : ``}
		${size ? `font-size:			${size};` : ``}
		${weight ? `font-weight:			${weight};` : ``}
		${mb ? `margin-bottom:		${mb};` : ``}
		${maxW ? `max-width:		${maxW};` : ``}
		${minW ? `min-width:		${minW};` : ``}
		${display ? `display:		${display} !important;` : ``}
		${align ? `text-align:			${align};` : ``}
	`
}

export const TextWrapper = styled.p<TextPropsType>`
    line-height: 1.5;
	color: ${GV('color')};
	font-family: var(--body-font);
	${({ queries, ...rest }: TextPropsType) => `
		${setStyle(rest)}
		${queries
			? Object.keys(queries).reverse()?.map((breakpoint: string) => {
				return `@media (max-width: ${breakpoint}px) {
							${setStyle(queries[breakpoint])}
						}`;
			}).join('')
			: ``
		}
	`}
`

export const SpanWrapper = styled(TextWrapper)`
    display: inline-block;
`
