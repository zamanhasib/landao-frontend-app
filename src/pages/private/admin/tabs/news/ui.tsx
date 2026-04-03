import Button from "components/basic/button";
import Flex from "components/basic/flex";
import { Input, Textarea } from "components/basic/input";

interface NewsTabUIProps {
    handleTitle:any,
    handleDescription:any
    confirmAdd:any
    loading:boolean
}

export default function NewsTabUI({ handleDescription, handleTitle, confirmAdd, loading }:NewsTabUIProps) {
    return (
        <Flex $style={{
            fDirection: "column",
            gap:"1rem"
        }}>
            <Input onChange={(e:any) => handleTitle(e)} placeholder="Please enter news title" label="Title" $style={{
                bg: "#090909",
                radius: "1rem"
            }} />
            <Textarea onChange={(e:any) => handleDescription(e)} placeholder="Please enter news description" label="Description" $style={{
                bg: "#090909",
                radius: "1rem"
            }} />
            <Flex $style={{
                hAlign:"flex-end",
            }}>
                <Button loading={loading} onClick={confirmAdd} $style={{
                    bg: "bg-2",
                    kind: "radius",
                    hover: "bg-hover"
                }}>
                    Confirm
                </Button>
            </Flex>
        </Flex>
    )
}