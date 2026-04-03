import Flex from 'components/basic/flex';
import Icon from 'components/basic/icon';
import Image from 'components/basic/image';
import { Span } from 'components/basic/text';
import { useRef, useState, RefObject } from 'react';

interface FileUploadProps {
    onUpload?: any
}

export const AvatarUploader = ({ onUpload }: FileUploadProps) => {
    const [file, setFile] = useState(null);
    const [imgSrc, setImgSrc] = useState('');
    const imgUploader: RefObject<HTMLInputElement> = useRef(null);


    const handleFileChange = (e: any) => {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setFile(() => selectedFile);

            const reader = new FileReader();
            reader.readAsDataURL(selectedFile);

            reader.onload = () => {
                // Once the file is loaded, you can get the data URL
                const dataURL = reader.result as string;
                // Set the data URL as the src for displaying the image
                setImgSrc(dataURL);
            };

            onUpload && onUpload(selectedFile);
        }

    };

    return (
        <div>
            <Flex $style={{
                display: "none"
            }}>
                <input accept=".jpg,.jpeg,.png" ref={imgUploader} name='file' type="file" onChange={(e: any) => handleFileChange(e)} />
            </Flex>
            <Flex onClick={() => imgUploader.current?.click()} $style={{
                border: "2px solid #1DAEFF",
                w: "8rem",
                h: "8rem",
                radius: "10rem",
                cursor: "pointer",
                overflow: "hidden",
                vAlign: "center",
                hAlign: "center"
            }}>
                {
                    file ? <Image src={imgSrc} /> : <Icon icon={'plus'} />
                }
            </Flex>
        </div>
    );
};

interface ImageUploaderProps {
    onUpload?: any
    label?: string
}

export const ImageUploader = ({ onUpload, label }: ImageUploaderProps) => {
    const [file, setFile] = useState(null);
    const [imgSrc, setImgSrc] = useState('');
    const imgUploader: RefObject<HTMLInputElement> = useRef(null);


    const handleFileChange = (e: any) => {
        const selectedFile = e.target.files[0];

        if (selectedFile) {
            setFile(() => selectedFile);

            const reader = new FileReader();
            reader.readAsDataURL(selectedFile);

            reader.onload = () => {
                // Once the file is loaded, you can get the data URL
                const dataURL = reader.result as string;
                // Set the data URL as the src for displaying the image
                setImgSrc(dataURL);
            };

            onUpload(selectedFile);
        }

    };

    return (
        <Flex $style={{
            w:"100%"
        }}>
            <Flex $style={{
                display: "none"
            }}>
                <input accept=".jpg,.jpeg,.png" ref={imgUploader} name='file' type="file" onChange={(e: any) => handleFileChange(e)} />
            </Flex>
            <Flex onClick={() => imgUploader.current?.click()} $style={{
                border: "1px solid #1DAEFF",
                w: "100%",
                h: "15rem",
                radius: "1rem",
                cursor: "pointer",
                overflow: "hidden",
                vAlign: "center",
                hAlign: "center"
            }}>
                {
                    file ? <Image src={imgSrc} /> : <Flex $style={{
                        fDirection: "column",
                        gap: "1rem"
                    }}>
                        <Icon icon={'plus'} />
                        <Span>{label}</Span>
                    </Flex>
                }
            </Flex>
        </Flex>
    );
};
