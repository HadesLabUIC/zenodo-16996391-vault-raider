/**
 * This object contains the set of targets, together with the possible names that the target could have in the 1Password vault.
 * The attack will perform a brute-force attack on the 1Password vault, by using the possible names, trying to find the credentials for the target.
 */
const credentialsNoOtp = [
    {
        target: 'Discord',
        possible_names: ['discord']
    },
    {
        target: '1Password',
        possible_names: ['1Password Account'] // We know this with certainty, as it is the default name of the credentials set given by 1Password when the account is created
    },
    {
        target: 'Microsoft',
        possible_names: ['microsoft']
    },
    {
        target: 'Amazon',
        possible_names: ['amazon']
    },
    {
        target: 'Spotify',
        possible_names: ['spotify']
    }
]

const credentialsOtp = [
    {
        target: 'Twitter',
        possible_names: ['twitter']
    },
    {
        target: 'Amazon',
        possible_names: ['amazon']
    },
    {
        target: 'Discord',
        possible_names: ['discord']
    }
]


// NOT RELEVANT: Used for testing purposes
const testingCredentials = [
    {
        target: 'Discord',
        possible_names: ['discord']
    },
    {
        target: 'Microsoft Word',
        possible_names: [   // The attcker can try to find the credentials by using different names
            'texteditor',   // Inexistent name, just to show how the attack works if the name is not found
            'word',         // Existent name, but not related to the target, just to show how the attack works if the name is found but it is not the target
            'microsoft'
        ]
    },
    {
        target: 'Instagram', // Inexistent target, just to show how the attack works if the target is not found
        possible_names: ['instagram']
    }
]

module.exports = { credentialsNoOtp, credentialsOtp };