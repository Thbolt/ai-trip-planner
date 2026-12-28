import React, { useState } from "react";
import { NumberInput } from "@/components/number-input";
import { Button } from "@/components/ui/button";

function SelectDaysUI({onSelectedOption}:any) {
    const [days, setDays] = useState(5);

    const handleConfirm = () => {
        onSelectedOption(String(days));
    }
    return (
        <div>
            <div className="text-center items-center flex-cols bg-white rounded-xl p-4 text-lg font-bold">
                <h2>Select Days</h2>
                <NumberInput min={1} value={days} onValueChange={(value)=>{setDays(Number(value))}} max={100} defaultValue={3} className="text-lg border rounded-full" theme="light"/>
                <Button onClick={handleConfirm}>Confirm</Button>
            </div>
        </div>
    )
}

export default SelectDaysUI