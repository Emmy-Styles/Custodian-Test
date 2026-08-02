class AssetApi {
    constructor(request) {
        this.request = request;
    }

    async getAssetIdByTag(tag) {

        const response = await this.request.get(
            `${process.env.API_BASE_URL}/api/v1/asset?page=1&page_size=20`
        );

        const body = await response.json();

        const asset = body.Data.data.find(
            asset => asset.Tag === tag
        );

        if (!asset) {
            throw new Error(`Asset with tag "${tag}" was not found.`);
        }

        return asset.Id;
    }

    async deleteAsset(assetId) {

        const response = await this.request.delete(
            `${process.env.API_BASE_URL}/api/v1/asset/${assetId}`
        );

        return response;
    }

    async createAsset(assetTag) {

        const response = await this.request.post(
            `${process.env.API_BASE_URL}/api/v1/asset`,
            {
                data: {
                    secret: process.env.ASSET_SECRET,
                    confirmSecret: process.env.ASSET_SECRET,
                    shareKeysWithCustodians: true,
                    numOfKeys: 4,
                    minNumOfKeys: 2,
                    protectFile: false,
                    tag: assetTag,
                    type: 3,
                    beneficiaryId: 42,
                    value: 100000,
                    details: process.env.ASSET_DETAILS
                }
            }
        );

        if (!response.ok()) {
            throw new Error(`Failed to create asset. Status: ${response.status()}`);
        }

        return response;
    }
}

module.exports = AssetApi;