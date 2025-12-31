import React from 'react'

const Master = () => {
    return (
        <div>
            <h2>klu registration form</h2>
            <tabel>
                <tr>
                    <th>enter your name:</th>
                    <td><input type="text" placeholder="enter your name"></input></td>
                </tr>

                <tr>
                    <th>enter your email:</th>
                    <td><input type="text" placeholder="enter your email"></input></td>
                </tr>

                <tr>
                    <th>enter your phone number:</th>
                    <td><input type="text" placeholder="enter your phone number"></input></td>
                </tr>
                <tr>
                    <td><button class="btn-submit">Submit</td>
                </tr>
            </tabel>
        </div>
    )
}

export default Master
