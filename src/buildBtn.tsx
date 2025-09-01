type BoxProps = {
    index: number,
    onRemove: (index: number) => void,
}

export function Box({ index, onRemove }: BoxProps) {
    return (
        <div style={{ border: "1px solid black" }}
             onClick={() => onRemove(index)}>
            {index + 1} 값
        </div>
    )
}