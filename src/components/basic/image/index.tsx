import { ImagePropsType, ImageWrapper, StyledImage, StyledImagePropsType } from "./image.style";

interface PropsType extends StyledImagePropsType {
    src?: string
    alt?: string,
    [key: string]: any,
    children?: any
    $style?: ImagePropsType
}

const Image = ({ $style, src, alt='LANDAO Asset', ...rest }: PropsType) => {
    return (
        <ImageWrapper {...$style} {...rest}>
            <StyledImage data-src={src} src={src} alt={alt} {...rest} loading="lazy" />
        </ImageWrapper>
    )
}

export default Image;
