import React, {useState} from 'react';
import {deposit, withdraw} from "../src/actions/accountActions.js";
import {store} from "../src/configureStore/store.js";

const Operation = () => {
    const [sum, setSum] = useState(0);

    return (
        <div>
            <button onClick={() => store.dispatch(withdraw(sum))}>Withdraw</button>
            <input type={'number'}
                   onChange={e => setSum(+e.target.value)}
                   value={sum} />
            <button onClick={() => store.dispatch(deposit(sum))}>Deposit</button>
        </div>
    );
};

export default Operation;