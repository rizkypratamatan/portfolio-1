import React, {Fragment} from "react";


type Props = {
    first: string;
    second: string;
    third: string;
};

const Block: React.FC<Props> = ({first, second, third}) => {
    return <Fragment>
        <div className={`${first} absolute size-11.5 bg-primary-400`}></div>
        <div className={`${second} absolute size-11.5 bg-primary-400`}></div>
        <div className={`${third} absolute size-11.5 bg-primary-400`}></div>
    </Fragment>;
};

export default Block;
