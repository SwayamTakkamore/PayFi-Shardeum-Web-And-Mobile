abstract class AppConfig {
  String get appName;
  String get shardeumRpcUrl;
  int get shardeumChainId;
  String get explorerUrl;
  String get apiBaseUrl;
  bool get isDebugMode;
  String get sentryDsn;
  String get walletConnectProjectId;
}

class DevConfig implements AppConfig {
  @override
  String get appName => 'PayFi Tip Jar (Dev)';

  @override
  String get shardeumRpcUrl => 'https://sphinx.shardeum.org/';

  @override
  int get shardeumChainId => 8082;

  @override
  String get explorerUrl => 'https://explorer-sphinx.shardeum.org/';

  @override
  String get apiBaseUrl => 'https://dev-api.tipjar.app';

  @override
  bool get isDebugMode => true;

  @override
  String get sentryDsn => 'YOUR_DEV_SENTRY_DSN';

  @override
  String get walletConnectProjectId => 'YOUR_DEV_WC_PROJECT_ID';
}

class ProdConfig implements AppConfig {
  @override
  String get appName => 'PayFi Tip Jar';

  @override
  String get shardeumRpcUrl => 'https://sphinx.shardeum.org/';

  @override
  int get shardeumChainId => 8082;

  @override
  String get explorerUrl => 'https://explorer-sphinx.shardeum.org/';

  @override
  String get apiBaseUrl => 'https://api.tipjar.app';

  @override
  bool get isDebugMode => false;

  @override
  String get sentryDsn => 'YOUR_PROD_SENTRY_DSN';

  @override
  String get walletConnectProjectId => 'YOUR_PROD_WC_PROJECT_ID';
}

class ConfigManager {
  static late AppConfig _config;

  static void setConfig(AppConfig config) {
    _config = config;
  }

  static AppConfig get config => _config;
}

class ShardeumUnstablenetConfig {
  // Network Configuration
  static const String appName = 'TipJar';
  static const String appVersion = '1.0.0';

  // Shardeum Unstablenet Configuration
  static const String networkName = 'Shardeum Unstablenet';
  static const String rpcUrl = 'https://api-unstable.shardeum.org';
  static const int chainId = 8080;
  static const String explorerBaseUrl = 'https://explorer-unstable.shardeum.org/';

  // Contract Configuration (update after deployment)
  static const String tipJarContractAddress = '0x...'; // Update with deployed contract address

  // App Settings
  static const bool enableDebugMode = true;
  static const Duration transactionTimeout = Duration(minutes: 2);
  static const int maxRetryAttempts = 3;

  // UI Configuration
  static const double defaultTipAmount = 0.001; // 0.001 SHM
  static const List<double> quickTipAmounts = [0.001, 0.01, 0.1, 1.0];

  // Helper methods
  static String getTransactionUrl(String txHash) {
    return '$explorerBaseUrl/tx/$txHash';
  }

  static String getAddressUrl(String address) {
    return '$explorerBaseUrl/address/$address';
  }
}

